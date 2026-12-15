import type { MongoClientOptions } from 'mongodb';
import { MongoClient } from 'mongodb';
import { attachDatabasePool } from '@vercel/functions';

class DBConnectionException extends Error {}

const CLUSTER_URL = process.env.MONGODB_URI;

export const DATABASE_NAME = 'budgaide-db';

export const COLLECTIONS = {
    accounts: 'accounts',
    sessions: 'sessions',
    states: 'states'
};

if (CLUSTER_URL === undefined) {
    throw new DBConnectionException("L'URL de la base n'est pas définie.");
}

const options: MongoClientOptions = {
    appName: "devrel.vercel.integration",
    maxIdleTimeMS: 5000
};

const clusterClient = new MongoClient(CLUSTER_URL, options);

attachDatabasePool(clusterClient);

export default clusterClient;