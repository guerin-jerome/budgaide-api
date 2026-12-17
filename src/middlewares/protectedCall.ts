import type {Context, Next} from "hono";
import type { BlankEnv } from "hono/types";
import { UNAUTHORIZED_ERROR } from "../constants/error.constants.js";
import { TokenService } from "../services/token.service.js";
import { customLogger } from "../index.js";

function deniedAccess(context: Context) {
    customLogger("L'utilisateur n'a pas été authentifié, accès refusé.");
    context.status(401);
    return context.json(UNAUTHORIZED_ERROR);
}

export async function protectedCall(context:  Context<BlankEnv, "*">, next: Next) {
    const token = context.req.header('Authorization')?.split(" ")[1];

    if (!token) {
        return deniedAccess(context);
    }

    const session = await TokenService.identify(token);

    if (!session) {
        return deniedAccess(context);
    }

    await next();
}