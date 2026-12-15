import type { AppError } from "../types/error.types.js";

export const TECHNICAL_ERROR: AppError = {
    errorCode: 'TECHNICAL_ERROR',
    message: 'Une erreur technique est survenue, veuillez réessayer.'
}