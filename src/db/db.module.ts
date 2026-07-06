import { Global, Module } from '@nestjs/common';
import { drizzleProvider, DRIZZLE } from './db.provider';

/**
 * Global module exposing the Drizzle database instance under the DRIZZLE token.
 * Injectable from any provider once imported in AppModule.
 */
@Global()
@Module({
  providers: [drizzleProvider],
  exports: [DRIZZLE],
})
export class DbModule {}
