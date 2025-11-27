import { env } from 'node:process'
import { defineConfig } from 'drizzle-kit'

const { DATABASE_URL } = env

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}

export default defineConfig({
  casing: 'snake_case',
  dbCredentials: {
    url: DATABASE_URL,
  },
  dialect: 'postgresql',
  out: './drizzle',
  schema: './src/schema',
})
