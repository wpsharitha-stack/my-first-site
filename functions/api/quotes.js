export async function onRequestGet(context) {
    try {
        const { results } = await context.env.DB.prepare(
            "SELECT * FROM quotes ORDER BY id DESC LIMIT 20"
        ).all();
        return Response.json(results);
    } catch (e) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}

export async function onRequestPost(context) {
    try {
        const { author, text } = await context.request.json();
        if (!author || !text) {
            return Response.json({ error: "Author and text are required" }, { status: 400 });
        }
        await context.env.DB.prepare(
            "INSERT INTO quotes (author, text) VALUES (?, ?)"
        ).bind(author, text).run();
        
        return Response.json({ success: true });
    } catch (e) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}