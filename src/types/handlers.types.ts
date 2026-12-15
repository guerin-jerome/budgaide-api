import type { AppError } from "./error.types.js";

// Domain: Accounts
export interface AccountRegisterInput {
    name: string;
}

type AccountRegisterData = AccountRegisterInput & { _id: string; }

export type AccountRegisterResponse = AccountRegisterData | AppError;