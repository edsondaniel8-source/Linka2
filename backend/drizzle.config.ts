import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    host: "localhost",
    user: "linka_user",
    password: "",
    database: "linka2_database",
    port: 5432,
  },
  verbose: true,
  strict: true,
  breakpoints: true,
});