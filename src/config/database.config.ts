import 'dotenv/config';
import { join } from 'path';
import { DataSourceOptions } from 'typeorm';

const shared = {
  entities: [join(__dirname, '..', '**', '*.entity.{ts,js}')],
  migrations: [join(__dirname, '..', 'database', 'migrations', '*.{ts,js}')],
  synchronize: false,
};

// If DATABASE_URL is set (online database), use it. Otherwise use your local DB_* settings.
export const dbOptions: DataSourceOptions = process.env.DATABASE_URL
  ? {
      type: 'postgres',
      url: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      logging: ['error', 'warn', 'migration'],
      ...shared,
    }
  : {
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE ?? process.env.DB_NAME,
      logging: ['error', 'warn', 'migration'],
      ...shared,
    };