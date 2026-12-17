import type { CreateTokenResponse } from "../types/services.types.js";
import { createHash, randomBytes } from "node:crypto";

const TEN_DAYS = 864000 * 1000;

function createSession(userId: string): CreateTokenResponse {
    const token = randomBytes(32).toString('base64url');
    return {
        token,
        session: {
            _id: createHash('sha256').update(token).digest('hex'),
            userId,
            expiresAt: new Date(new Date().getTime() + TEN_DAYS),
        },
    };
}

export const TokenService = { createSession };
