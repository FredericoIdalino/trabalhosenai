import 'dotenv/config';
import { PrismaClient as SQLiteClient } from '../../generated/prisma-sqlite';

type AnyPrismaClient = SQLiteClient;

const dbUrl = process.env.DATABASE_URL ?? 'file:./dev.db';
const isPostgres = dbUrl.startsWith('postgresql://') || dbUrl.startsWith('postgres://');

function createClient(): AnyPrismaClient {
  if (isPostgres) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const { PrismaClient: PostgresClient } = require('../../generated/prisma-postgres');
      const client = new PostgresClient() as AnyPrismaClient;
      return client;
    } catch {
      console.warn(
        '[DB] Cliente PostgreSQL não encontrado. ' +
        'Execute "npm run prisma:setup:postgres" para gerar. ' +
        'Usando SQLite como fallback.',
      );
    }
  }

  return new SQLiteClient({
    datasources: { db: { url: isPostgres ? 'file:./dev.db' : dbUrl } },
  });
}

const prisma = createClient();

export default prisma;
