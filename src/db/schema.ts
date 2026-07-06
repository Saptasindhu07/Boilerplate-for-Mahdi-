/**
 * Drizzle schema.
 *
 * Define the tables the task requires here. The Drizzle table API looks like:
 *
 *   import { pgTable, uuid, text, integer, timestamp } from 'drizzle-orm/pg-core';
 *
 *   export const example = pgTable('example', {
 *     id: uuid('id').primaryKey().defaultRandom(),
 *     name: text('name').notNull(),
 *     createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
 *   });
 *
 * Then apply it to the database:
 *   - quick iteration:   npm run db:push
 *   - migration files:   npm run db:generate  &&  npm run db:migrate
 *
 * The connection and health check are already wired; you only need to model
 * the tables and write the endpoint logic.
 */

export {}; // placeholder — remove once you add your first table
