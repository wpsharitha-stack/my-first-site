export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Health / D1 connection check at /api/health
    if (url.pathname === "/api/health") {
      try {
        const result = await env.DB.prepare("SELECT 1 AS ok").first();
        return Response.json({
          ok: true,
          db: result,
        });
      } catch (err) {
        return Response.json(
          {
            ok: false,
            error: err.message,
          },
          { status: 500 }
        );
      }
    }

    // Quotes API at /api/quotes
    if (url.pathname === "/api/quotes") {
      if (request.method === "GET") {
        try {
          const { results } = await env.DB
            .prepare("SELECT id, author, text, created_at FROM quotes ORDER BY id DESC")
            .all();
          return Response.json(results);
        } catch (err) {
          return Response.json({ error: err.message }, { status: 500 });
        }
      }

      if (request.method === "POST") {
        try {
          const body = await request.json();
          const text = (body.text || "").trim();
          const author = (body.author || "Anonymous").trim();

          if (!text) {
            return Response.json({ error: "Quote text is required" }, { status: 400 });
          }

          const inserted = await env.DB
            .prepare(
              "INSERT INTO quotes (author, text) VALUES (?, ?) RETURNING id, author, text, created_at"
            )
            .bind(author || "Anonymous", text)
            .first();

          return Response.json(inserted, { status: 201 });
        } catch (err) {
          return Response.json({ error: err.message }, { status: 500 });
        }
      }

      return new Response("Method not allowed", { status: 405 });
    }

    // Serve static files (index.html, quotes.js, etc.)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not found", { status: 404 });
  },
};