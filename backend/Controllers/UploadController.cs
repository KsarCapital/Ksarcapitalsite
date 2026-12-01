#nullable enable

using KsarApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace KsarApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class UploadController(IUploadFileStore fileStore) : ControllerBase
{
    private const long MaxFileSizeBytes = 20 * 1024 * 1024;
    private const long MaxRequestSizeBytes = 25 * 1024 * 1024;
    private const int MaxFilesPerRequest = 10;

    private static readonly IReadOnlyDictionary<string, string> SafeImageTypes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
    {
        [".bmp"] = "image/bmp",
        [".gif"] = "image/gif",
        [".jpeg"] = "image/jpeg",
        [".jpg"] = "image/jpeg",
        [".png"] = "image/png",
        [".webp"] = "image/webp"
    };

    [HttpPost("single")]
    [HttpPost("/upload/single")]
    [RequestSizeLimit(MaxRequestSizeBytes)]
    public async Task<IActionResult> Single(IFormFile? file, CancellationToken cancellationToken)
    {
        if (!IsValidUpload(file))
        {
            return BadRequest("Provide one non-empty file no larger than 20 MB.");
        }

        var fileName = await fileStore.SaveAsync(file!, cancellationToken);
        return Ok(new { Url = $"/api/upload/files/{fileName}" });
    }

    [HttpPost("multiple")]
    [HttpPost("/upload/multiple")]
    [RequestSizeLimit(MaxRequestSizeBytes)]
    public async Task<IActionResult> Multiple(IFormFile[]? files, CancellationToken cancellationToken)
    {
        if (files is null || files.Length == 0 || files.Length > MaxFilesPerRequest ||
            files.Any(file => !IsValidUpload(file)) || files.Sum(file => file.Length) > MaxRequestSizeBytes)
        {
            return BadRequest("Provide 1 to 10 non-empty files totaling no more than 25 MB; each file must be no larger than 20 MB.");
        }

        var urls = new List<string>(files.Length);
        foreach (var file in files)
        {
            var fileName = await fileStore.SaveAsync(file, cancellationToken);
            urls.Add($"/api/upload/files/{fileName}");
        }

        return Ok(new { Urls = urls });
    }

    [HttpPost("image")]
    [HttpPost("/upload/image")]
    [RequestSizeLimit(MaxRequestSizeBytes)]
    public async Task<IActionResult> Image(IFormFile? file, CancellationToken cancellationToken)
    {
        if (!IsValidUpload(file) || !SafeImageTypes.ContainsKey(Path.GetExtension(file!.FileName)))
        {
            return BadRequest("Provide a supported raster image no larger than 20 MB.");
        }

        var fileName = await fileStore.SaveAsync(file!, cancellationToken);
        return Ok(new { Url = $"/api/upload/files/{fileName}" });
    }

    [HttpGet("files/{fileName}")]
    public async Task<IActionResult> Download(string fileName, CancellationToken cancellationToken)
    {
        if (!UploadFileNames.IsValid(fileName))
        {
            return NotFound();
        }

        var upload = await fileStore.OpenReadAsync(fileName, cancellationToken);
        if (upload is null)
        {
            return NotFound();
        }

        Response.Headers["X-Content-Type-Options"] = "nosniff";
        if (SafeImageTypes.TryGetValue(Path.GetExtension(fileName), out var imageContentType))
        {
            return File(upload.Content, imageContentType, enableRangeProcessing: true);
        }

        return File(upload.Content, "application/octet-stream", fileName, enableRangeProcessing: true);
    }

    private static bool IsValidUpload(IFormFile? file) =>
        file is { Length: > 0 and <= MaxFileSizeBytes };
}
