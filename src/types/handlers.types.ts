import type { AppError } from "./error.types.js";

// Domain: Accounts
export interface AccountRegisterInput {
    name: string;
}

export type AccountRegisterResponse = { token: string } | AppError;

export interface AccountLoginInput {
    name: string;
}

export type AccountLoginResponse = { token: string } | AppError;
