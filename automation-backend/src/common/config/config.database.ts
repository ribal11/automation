import { TypeOrmModuleOptions } from '@nestjs/typeorm';

import 'dotenv/config';
import * as path from 'path';
class ConfigService {
  constructor(private env: { [k: string]: string | undefined }) {}

  private getValue(key: string, throwOnMissing = true): string {
    const value = this.env[key];
    if (!value && throwOnMissing) {
      throw new Error(`config error - missing env.${key}`);
    }
    return value as string;
  }

  public getTypeOrmConfig(): TypeOrmModuleOptions {
    return {
      type: 'sqlite',
      database: this.getValue('SQLITE_DB_PATH') || '../db/data.sqlite3',
      entities: [path.join(__dirname, '../../modules/**/*.entity{.ts,.js}')],
      synchronize: true,
    };
  }
}

const configService = new ConfigService(process.env);

export { configService };
