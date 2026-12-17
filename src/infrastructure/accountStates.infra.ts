import type { AccountState } from "../types/entites.types.js";
import type { ClientSession } from "mongodb";
import { customLogger } from "../index.js";
import { InfrastructureException } from "../constants/error.constants.js";
import clusterClient, { COLLECTIONS, DATABASE_NAME } from "./database.js";

async function create(state: AccountState, session: ClientSession): Promise<void> {
    const database = clusterClient.db(DATABASE_NAME);

    try {
        await database.collection<AccountState>(COLLECTIONS.states).insertOne(state, { session });
    } catch (error) {
        customLogger("Erreur lors de la création d'un état d'un compte en base, détails: ", error as string);
        throw new InfrastructureException();
    }
}

export const AccountStatesInfrastructure = { create };
