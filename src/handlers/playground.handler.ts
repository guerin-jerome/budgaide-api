import type { Context } from "hono";

async function test(context: Context) {
    context.status(200);
    return context.json({ test: 'ok' });
}

export const PlaygroundHandler = { test };
