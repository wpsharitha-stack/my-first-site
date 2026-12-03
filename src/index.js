export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Health / D1 connection check at /api/health
    if (url.pathname === "/api/health") {
      try {
        const result = await env.DB.prepare("SELECT 1 AS connected").first();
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

    // Serve static HTML/CSS/JS assets for all other routes
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Worker is running.", { status: 200 });
  },
};