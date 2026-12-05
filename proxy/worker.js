// DiscVault barcode lookup proxy (Cloudflare Worker).
// Adds CORS headers and forwards ONLY UPC lookups to UPCitemdb.
// Set ALLOWED_ORIGIN in wrangler.toml to your app's exact address.
export default {
  async fetch(request, env) {
    const origin = env.ALLOWED_ORIGIN || "";
    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET,OPTIONS",
      "Vary": "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "GET") return new Response("method not allowed", { status: 405, headers: cors });
    if (!origin) return new Response("ALLOWED_ORIGIN not configured", { status: 500 });
    const upc = new URL(request.url).searchParams.get("upc") || "";
    if (!/^\d{8,14}$/.test(upc)) return new Response("invalid upc", { status: 400, headers: cors });
    try {
      const r = await fetch("https://api.upcitemdb.com/prod/trial/lookup?upc=" + upc, {
        cf: { cacheTtl: 86400, cacheEverything: true },
      });
      return new Response(r.body, {
        status: r.status,
        headers: { ...cors, "Content-Type": "application/json", "X-Upstream-Status": String(r.status) },
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: "upstream_unreachable" }), {
        status: 502,
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }
  },
};
