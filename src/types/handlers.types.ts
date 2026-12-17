import type { AppError } from "./error.types.js";

// Domain: Accounts
export interface AccountRegisterInput {
    name: string;
}

export type AccountRegisterResponse = { token: string } | AppError;
