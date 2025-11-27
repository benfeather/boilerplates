import { pgTable, uuid, varchar } from 'drizzle-orm/pg-core'
import { timestamps } from '../utils/columns'

export const users = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),

  firstName: varchar({ length: 255 }).notNull(),

  lastName: varchar({ length: 255 }).notNull(),

  email: varchar({ length: 255 }).notNull().unique(),

  password: varchar({ length: 255 }).notNull(),

  ...timestamps,
})
