import type {
    AccountLoginInput,
    AccountLoginResponse,
    AccountRegisterInput,
    AccountRegisterResponse
} from "../types/handlers.types.js";
import type { Account, AccountState } from "../types/entites.types.js";
import { randomUUID } from 'node:crypto';
import { DomainException, USER_ALREADY_EXISTS, USER_DOESNT_EXISTS } from "../constants/error.constants.js";
import { emptyState } from "../constants/state.constants.js";
import { TokenService } from "./token.service.js";
import { AccountInfrastructure } from "../infrastructure/accounts.infra.js";
import { SessionInfrastructure } from "../infrastructure/sessions.infra.js";
import { AccountStatesInfrastructure } from "../infrastructure/accountStates.infra.js";
import clusterClient from "../infrastructure/database.js";

async function register(body: AccountRegisterInput): Promise<AccountRegisterResponse> {
    const lowercaseName = body.name.trim().toLocaleLowerCase('fr');

    const clientSession = clusterClient.startSession();

    const token = await clientSession.withTransaction(async () => {
        const accountFound = await AccountInfrastructure.findByName(lowercaseName, clientSession);

        if (accountFound !== null) {
            throw new DomainException(USER_ALREADY_EXISTS.message, USER_ALREADY_EXISTS.errorCode)
        }

        const id = randomUUID();

        const account: Account = {
            _id: id,
            name: lowercaseName,
        }

        const accountState: AccountState = {
            _id: id,
            version: 0,
            state: emptyState
        }

        const { token, session } = TokenService.createSession(account._id);

        await AccountInfrastructure.create(account, clientSession);
        await AccountStatesInfrastructure.create(accountState, clientSession);
        await SessionInfrastructure.create(session, clientSession);

        return token;
    });

    await clientSession.endSession();

   return { token };
}

async function login(body: AccountLoginInput): Promise<AccountLoginResponse> {
    const lowercaseName = body.name.trim().toLocaleLowerCase('fr');

    const clientSession = clusterClient.startSession();

    const token = await clientSession.withTransaction(async () => {
        const accountFound = await AccountInfrastructure.findByName(lowercaseName, clientSession);

        if (accountFound === null) {
            throw new DomainException(USER_DOESNT_EXISTS.message, USER_DOESNT_EXISTS.errorCode)
        }

        const { token, session } = TokenService.createSession(accountFound._id);

        await SessionInfrastructure.create(session, clientSession);

        return token;
    });

    await clientSession.endSession();

    return { token };
}

export const AccountService = { register, login };
