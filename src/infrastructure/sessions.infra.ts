import type { Session } from "../types/entites.types.js";
import type { ClientSession } from "mongodb";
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

export const SessionInfrastructure = { create };
