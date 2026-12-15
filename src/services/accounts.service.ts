import type { AccountRegisterInput, AccountRegisterResponse } from "../types/handlers.types.js";
import type { Account } from "../types/entites.types.js";
import { randomUUID } from 'node:crypto';
import { DomainException, USER_ALREADY_EXISTS } from "../constants/error.constants.js";
import { AccountInfrastructure } from "../infrastructure/accounts.infra.js";

async function register(body: AccountRegisterInput): Promise<AccountRegisterResponse> {
    const lowercaseName = body.name.trim().toLocaleLowerCase('fr');

    const accountFound = await AccountInfrastructure.findByName(lowercaseName);

    if (accountFound !== null) {
        throw new DomainException(USER_ALREADY_EXISTS.message, USER_ALREADY_EXISTS.errorCode)
    }

    const account: Account = {
        _id: randomUUID(),
        name: lowercaseName,
    }

    await AccountInfrastructure.create(account);

    // TODO: créer une session avec token.

   return account;
}

export const AccountService = { register };
