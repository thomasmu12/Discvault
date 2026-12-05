# DiscVault lookup proxy

Optional Cloudflare Worker for issue #1 (reliable barcode identification).
It is NOT used by the app yet; `index.html` is unchanged.

## What it does
- Accepts `GET /?upc=<8-14 digits>`.
- Forwards only to UPCitemdb's trial lookup endpoint.
- Adds CORS headers for the single origin in `ALLOWED_ORIGIN`.
- Passes through upstream status codes (e.g. 429) and adds an `X-Upstream-Status` header, so the app can later distinguish no match, rate limit and network failure.
- Caches successful responses for 24 hours.

## Deploy
1. Create a free Cloudflare account.
2. Edit `wrangler.toml`: set `ALLOWED_ORIGIN` to your app's exact address (no trailing slash).
3. From this folder run `npx wrangler deploy`.
4. Test: open `<worker-address>/?upc=786936862126` in a browser.

## Limits and caveats
- UPCitemdb free tier: 100 combined requests/day per IP. All users share the Worker's IP, so this is a prototype-only limit.
- This does not by itself prove the current failure is CORS; confirm with browser developer tools.
- Do not put API keys in `wrangler.toml`; use `wrangler secret put`.

Related: #1
