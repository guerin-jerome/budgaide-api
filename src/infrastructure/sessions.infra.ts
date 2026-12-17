import type { Session } from "../types/entites.types.js";
import type { ClientSession, WithId } from "mongodb";
import type { FindOneSessionRequest } from "../types/infra.types.js";
import { customLogger } from "../index.js";
import { InfrastructureException } from "../constants/error.constants.js";
import clusterClient, { COLLECTIONS, DATABASE_NAME } from "./database.js";

async function create(session: Session, clientSession: ClientSession): Promise<void> {
    const database = clusterClient.db(DATABASE_NAME);

    try {
        await database.collection<Session>(COLLECTIONS.sessions).insertOne(session, { session: clientSession });
    } catch (error) {
        customLogger("Erreur lors de la création d'une session en base, détails: ", error as string);
        throw new InfrastructureException();
    }
}

async function findOne(request: FindOneSessionRequest, clientSession: ClientSession): Promise<WithId<Session> | null> {
    const database = clusterClient.db(DATABASE_NAME);

    try {
        return await database.collection<Session>(COLLECTIONS.sessions).findOne(request, { session: clientSession });
    } catch (error) {
        customLogger("Erreur lors de la récupération d'une session en base, détails: ", error as string);
        throw new InfrastructureException();
    }
}

export const SessionInfrastructure = { create, findOne };
