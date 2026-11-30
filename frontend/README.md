# Ksar Capital Next.js frontend

This frontend is an incremental modernization. The existing Blazor application remains in the solution while the Next.js site carries the public pages and existing content.

## Run locally

1. Start the ASP.NET Core project so the API is available at `http://localhost:5080` (or set `API_URL` to the actual API origin).
2. In this directory, install dependencies with `npm ci`.
3. Run `npm run dev` and open `http://localhost:3000`.

The Next.js server proxies `/api/*` requests to `API_URL`. The environment variable must be the API origin, without a trailing path. Do not expose private backend credentials through `NEXT_PUBLIC_*` variables.

## Production deployment

Set `API_URL` in the build environment to the deployed ASP.NET Core API origin, then run `npm run build` and `npm start`. Next.js records rewrite destinations during the build, so changing `API_URL` only after building will not change the proxy target. The public pages can be deployed independently; upload features require the API to be reachable from the Next.js server.
