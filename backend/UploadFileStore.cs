#nullable enable

using Azure.Identity;
using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.StaticFiles;

namespace KsarApi.Services;

public sealed record StoredUpload(Stream Content, string? ContentType);

public interface IUploadFileStore
{
    Task<string> SaveAsync(IFormFile file, CancellationToken cancellationToken);
    Task<StoredUpload?> OpenReadAsync(string fileName, CancellationToken cancellationToken);
}

public static class UploadFileStoreServiceCollectionExtensions
{
    public static IServiceCollection AddUploadFileStore(
        this IServiceCollection services,
        IConfiguration configuration,
        IWebHostEnvironment environment)
    {
        var containerUri = configuration["BlobStorage:ContainerUri"];
        if (Uri.TryCreate(containerUri, UriKind.Absolute, out var uri) && uri.Scheme == Uri.UriSchemeHttps)
        {
            services.AddSingleton<IUploadFileStore>(_ =>
                new AzureBlobUploadFileStore(new BlobContainerClient(uri, new DefaultAzureCredential())));
        }
        else if (environment.IsProduction())
        {
            throw new InvalidOperationException("BlobStorage:ContainerUri must be configured in production.");
        }
        else
        {
            services.AddSingleton<IUploadFileStore>(_ => new LocalUploadFileStore(environment));
        }

        return services;
    }
}

internal sealed class AzureBlobUploadFileStore(BlobContainerClient containerClient) : IUploadFileStore
{
    private readonly BlobContainerClient containerClient = containerClient;

    public async Task<string> SaveAsync(IFormFile file, CancellationToken cancellationToken)
    {
        var fileName = UploadFileNames.Create(file.FileName);
        var blob = containerClient.GetBlobClient(fileName);
        await using var content = file.OpenReadStream();
        await blob.UploadAsync(content, new BlobUploadOptions
        {
            HttpHeaders = new BlobHttpHeaders
            {
                ContentType = string.IsNullOrWhiteSpace(file.ContentType) ? "application/octet-stream" : file.ContentType
            }
        }, cancellationToken);

        return fileName;
    }

    public async Task<StoredUpload?> OpenReadAsync(string fileName, CancellationToken cancellationToken)
    {
        var blob = containerClient.GetBlobClient(fileName);
        if (!await blob.ExistsAsync(cancellationToken))
        {
            return null;
        }

        var properties = await blob.GetPropertiesAsync(cancellationToken: cancellationToken);
        var content = await blob.OpenReadAsync(cancellationToken: cancellationToken);
        return new StoredUpload(content, properties.Value.ContentType);
    }
}

internal sealed class LocalUploadFileStore(IWebHostEnvironment environment) : IUploadFileStore
{
    private readonly string uploadDirectory = Path.Combine(environment.ContentRootPath, "App_Data", "uploads");
    private readonly FileExtensionContentTypeProvider contentTypeProvider = new();

    public async Task<string> SaveAsync(IFormFile file, CancellationToken cancellationToken)
    {
        Directory.CreateDirectory(uploadDirectory);
        var fileName = UploadFileNames.Create(file.FileName);
        var path = Path.Combine(uploadDirectory, fileName);

        await using var destination = new FileStream(path, FileMode.CreateNew, FileAccess.Write, FileShare.None);
        await using var source = file.OpenReadStream();
        await source.CopyToAsync(destination, cancellationToken);
        return fileName;
    }

    public Task<StoredUpload?> OpenReadAsync(string fileName, CancellationToken cancellationToken)
    {
        var path = Path.Combine(uploadDirectory, fileName);
        if (!File.Exists(path))
        {
            return Task.FromResult<StoredUpload?>(null);
        }

        var content = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.Read);
        contentTypeProvider.TryGetContentType(fileName, out var contentType);
        return Task.FromResult<StoredUpload?>(new StoredUpload(content, contentType));
    }
}

internal static class UploadFileNames
{
    public static string Create(string originalName)
    {
        var extension = Path.GetExtension(originalName);
        if (extension.Length > 12 || extension.Skip(1).Any(character => !char.IsAsciiLetterOrDigit(character)))
        {
            extension = string.Empty;
        }

        return $"{Guid.NewGuid():N}{extension.ToLowerInvariant()}";
    }

    public static bool IsValid(string fileName) =>
        Guid.TryParseExact(Path.GetFileNameWithoutExtension(fileName), "N", out _) &&
        StringComparer.Ordinal.Equals(Path.GetFileName(fileName), fileName);
}
