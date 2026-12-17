interface ExpiredAtSession {
    $gt: Date;
}

export interface FindOneSessionRequest {
    _id: string;
    expiresAt: ExpiredAtSession
}
