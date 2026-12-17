import type { Session } from "./entites.types.js";

export interface CreateTokenResponse {
    token: string;
    session: Session;
}
