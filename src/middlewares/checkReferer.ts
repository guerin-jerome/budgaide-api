import type { Context, Next } from "hono";
import type { BlankEnv } from "hono/types";
import { env } from "hono/adapter";
import { TECHNICAL_ERROR } from "../constants/error.constants.js";

export async function checkReferer(context:  Context<BlankEnv, "*">, next: Next) {
    const referer = context.req.header('Referer') ?? "";

    const { ALLOWED_ORIGINS } = env<{ ALLOWED_ORIGINS: string }>(context);
    const allowedOrigins = ALLOWED_ORIGINS.split(',');

    const isRefererAllowed = allowedOrigins.includes(referer);

    if (!isRefererAllowed) {
        context.status(500);
        return context.json(TECHNICAL_ERROR);
    }

    await next();
}