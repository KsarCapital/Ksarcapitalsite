# Azure App Service deployment

This setup deploys the Next.js site and ASP.NET Core API as separate Linux App Services, plus a private Blob Storage container for uploads. The API uses its system-assigned managed identity to access blobs; no storage keys or publish profiles are stored in the repository. The frontend and API share a configurable App Service plan. The default B1 plan and LRS storage incur Azure charges; check current regional pricing before provisioning and select a larger supported SKU if the site needs deployment slots, scale-out, or higher capacity.

## Provision the Azure resources

Install the Azure CLI with Bicep support, sign in, and select your subscription. The template creates resources only when you run a deployment; a Git push does not provision infrastructure.

```powershell
az login
az account set --subscription <subscription-id>
az group create --name <resource-group> --location <azure-region>
az deployment group create `
  --resource-group <resource-group> `
  --template-file infra/main.bicep `
  --parameters namePrefix=ksarcap environmentName=prod location=<azure-region>
```

Save the deployment outputs `frontendAppName`, `apiAppName`, `frontendUrl`, and `apiUrl`. The resource group and deployment identity need permission to create App Service, Storage, and the scoped `Storage Blob Data Contributor` role assignment. The API identity receives access only to the private `uploads` container. Storage shared-key authentication and public blob access are disabled.

## Configure GitHub Actions OIDC

Create a Microsoft Entra application/service principal for GitHub Actions and configure its federated identity credential for the subject `repo:KsarCapital/Ksarcapitalsite:environment:production`. Restrict the `production` GitHub environment to the `master` branch using its deployment branch rules. Grant the principal the built-in **Website Contributor** role scoped to the two App Services, and the minimum additional permissions needed to deploy ZIP packages and read the target resource group. Avoid subscription-wide Owner or Contributor roles.

Create these GitHub **repository variables** (not secrets):

- `AZURE_CLIENT_ID` — Entra application/client ID
- `AZURE_TENANT_ID` — Entra tenant ID
- `AZURE_SUBSCRIPTION_ID` — subscription ID
- `AZURE_RESOURCE_GROUP` — resource group used above
- `AZURE_FRONTEND_APP_NAME` — Bicep output `frontendAppName`
- `AZURE_API_APP_NAME` — Bicep output `apiAppName`
- `API_URL` — Bicep output `apiUrl`, including `https://`

The workflows request a short-lived OIDC token; no Azure password, publish profile, or storage key is committed. Protect the `production` environment with the repository's review rules before enabling production deployments.

## Deployments

Push changes to `frontend/` or `backend/` on `master`, or start the matching workflow manually from GitHub Actions. The frontend workflow builds the Next.js standalone server with `API_URL` set at build time; its API rewrites are generated during that build. The API workflow publishes the .NET 10 API. Both workflows deploy through the Azure CLI after OIDC sign-in.

The old Blazor App Service workflow remains available only through manual dispatch and will not automatically deploy over the new frontend/API.

## Local development

The API uses a local `App_Data/uploads` folder if `BlobStorage:ContainerUri` is not set in Development. Set `API_URL=http://localhost:5080` in a local `frontend/.env.local` file (never commit that file), start the API, then run `npm ci` and `npm run dev` from `frontend/`.

## Operational notes

- Uploaded files are limited to 20 MB each and 25 MB total per multi-file request. They are stored in private Blob Storage and served through the API. Only a small set of raster image formats is served inline; other files are downloaded as attachments.
- The report proxy controller is excluded from the deployable API because its legacy URL-forwarding behavior needs a trusted-host allowlist before it can safely be exposed publicly.
- The API's Swagger UI is enabled only in Development.
- Review App Service and Storage costs, Azure region availability, backup/retention requirements, custom domains, monitoring, and traffic capacity before production launch. This repo configures a baseline deployment, not a full production operations plan.
