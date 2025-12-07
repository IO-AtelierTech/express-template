import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import type { z } from 'zod'

/**
 * Example users table schema.
 * Demonstrates Drizzle ORM with Zod validation integration.
 */
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
})

// Zod schemas generated from Drizzle schema
export const insertUserSchema = createInsertSchema(users)
export const selectUserSchema = createSelectSchema(users)

// TypeScript types inferred from Zod schemas
export type InsertUser = z.infer<typeof insertUserSchema>
export type SelectUser = z.infer<typeof selectUserSchema>
