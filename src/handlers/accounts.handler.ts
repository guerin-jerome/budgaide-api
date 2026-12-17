import type { AccountLoginInput, AccountRegisterInput } from "../types/handlers.types.js";
import type { Context } from "hono";
import { AccountService } from "../services/accounts.service.js";
import { DomainException, InfrastructureException, TECHNICAL_ERROR } from "../constants/error.constants.js";

async function register(context: Context) {
    const body: AccountRegisterInput = await context.req.json();

    try {
        const response = await AccountService.register(body);
        context.status(200);
        return context.json(response);
    } catch (error) {
        if (error instanceof DomainException) {
            context.status(400);
            return context.json({
                errorCode: error.code,
                message: error.message
            });
        }

        if (error instanceof InfrastructureException) {
            context.status(500);
            return context.json(TECHNICAL_ERROR);
        }
    }
}

async function login(context: Context) {
    const body: AccountLoginInput = await context.req.json();

    try {
        const response = await AccountService.login(body);
        context.status(200);
        return context.json(response);
    } catch (error) {
        if (error instanceof DomainException) {
            context.status(404);
            return context.json({
                errorCode: error.code,
                message: error.message
            });
        }

        if (error instanceof InfrastructureException) {
            context.status(500);
            return context.json(TECHNICAL_ERROR);
        }
    }
}

export const AccountHandler = { register, login };
