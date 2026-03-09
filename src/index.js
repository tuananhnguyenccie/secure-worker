function esc(s = "") {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const email =
      request.headers.get("cf-access-authenticated-user-email") || "unknown";
    const timestamp = new Date().toISOString();
    const country = request.cf?.country || "Unknown";

    if (url.pathname.startsWith("/secure/")) {
      const key = decodeURIComponent(url.pathname.slice("/secure/".length));
      const object = await env.FLAGS_BUCKET.get(`${key.toLowerCase()}.png`);

      if (!object) {
        return new Response("Flag not found", { status: 404 });
      }

      return new Response(object.body, {
        headers: {
          "Content-Type": "image/png",
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Authenticated User</title>
  </head>
  <body>
    <main>
      <p>${esc(email)} authenticated at ${esc(timestamp)} from
      <a href="/secure/${encodeURIComponent(country)}">${esc(country)}</a></p>
    </main>
  </body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  }
};
