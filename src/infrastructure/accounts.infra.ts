import type { Account } from "../types/entites.types.js";
import type { ClientSession, WithId } from "mongodb";
import { customLogger } from "../index.js";
import { InfrastructureException } from "../constants/error.constants.js";
import clusterClient, { COLLECTIONS, DATABASE_NAME } from "./database.js";

async function create(account: Account, session: ClientSession): Promise<void> {
    const database = clusterClient.db(DATABASE_NAME);

    try {
        await database.collection<Account>(COLLECTIONS.accounts).insertOne(account, { session });
    } catch (error) {
        customLogger("Erreur lors de la création d'un compte en base, détails: ", error as string);
        throw new InfrastructureException();
    }
}

async function findByName(name: string, session: ClientSession): Promise<WithId<Account> | null> {
    const database = clusterClient.db(DATABASE_NAME);

    try {
        return await database.collection<Account>(COLLECTIONS.accounts).findOne({ name }, { session });
    } catch (error) {
        customLogger("Erreur lors de la récupération d'un compte par son nom d'utilisateur: ", error as string);
        throw new InfrastructureException();
    }
}

export const AccountInfrastructure = { create, findByName };
