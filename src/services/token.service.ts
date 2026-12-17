import type { CreateTokenResponse } from "../types/services.types.js";
import type { FindOneSessionRequest } from "../types/infra.types.js";
import { createHash, randomBytes } from "node:crypto";
import { SessionInfrastructure } from "../infrastructure/sessions.infra.js";
import clusterClient from "../infrastructure/database.js";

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

async function identify(token: string) {
    const request: FindOneSessionRequest = {
        _id: createHash('sha256').update(token).digest('hex'),
        expiresAt: { $gt: new Date() },
    }

    const clientSession = clusterClient.startSession();

    const session = await clientSession.withTransaction(async () => {
        return await SessionInfrastructure.findOne(request, clientSession);
    });

    await clientSession.endSession();

    return session;
}

export const TokenService = { createSession, identify };
