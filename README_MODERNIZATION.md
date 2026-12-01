# Ksar Capital website modernization

The selected modern website is the Next.js application in `frontend/`. The Blazor project remains in the repository during the incremental migration. Azure deployment uses separate Linux App Services for the Next.js frontend and the .NET 10 API, with private Azure Blob Storage for uploaded files. See [`infra/README.md`](infra/README.md) for provisioning, GitHub OIDC configuration, and deployment instructions.

## Local development

Start the ASP.NET API at `http://localhost:5080`, set `API_URL=http://localhost:5080` in an uncommitted `frontend/.env.local`, then run `npm ci` and `npm run dev` from `frontend/`. The site is served at `http://localhost:3000` (or `3001` if the default port is busy).

The API uses a local upload directory for Development. Azure uses Blob Storage with the API's managed identity.

## Deployment

Provision the Azure resources from `infra/main.bicep`, configure the GitHub OIDC identity and repository variables, then push changes under `frontend/` or `backend/` to `master`. The corresponding workflow builds and deploys only that application. See `infra/README.md` for exact requirements and cost/security notes.
