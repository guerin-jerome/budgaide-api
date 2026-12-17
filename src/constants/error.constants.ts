import type { AppError } from "../types/error.types.js";

export const TECHNICAL_ERROR: AppError = {
    errorCode: "TECHNICAL_ERROR",
    message: "Une erreur technique est survenue, veuillez réessayer."
}

export const UNAUTHORIZED_ERROR: AppError = {
    errorCode: "UNAUTHORIZED_ERROR",
    message: "Votre session est expirée, veuillez vous reconnecter."
}

export const USER_ALREADY_EXISTS: AppError = {
    errorCode: "USER_ALREADY_EXISTS",
    message: "Ce nom d'utilisateur existe déjà, veuillez changer."
}

export const USER_DOESNT_EXISTS: AppError = {
    errorCode: "USER_DOESNT_EXISTS",
    message: "Ce nom d'utilisateur n'existe pas, veuillez changer."
}

export class DomainException extends Error {
    public code: string;
    constructor(message: string, code: string) {
        super(message);
        this.name = 'DomainException';
        this.code = code;
    }
}

export class InfrastructureException extends Error {
    constructor() {
        super()
        this.message = TECHNICAL_ERROR.message;
        this.name = 'InfrastructureException';
    }
}
