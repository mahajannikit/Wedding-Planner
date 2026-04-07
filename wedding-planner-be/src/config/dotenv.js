import dotenv from "dotenv";

dotenv.config({ path: ".env" }); // MENTION THE INSTANCE HERE TO RUN AS DEFAULT

const environment = process.env.environment?.trim();
if (environment) {
  const result = dotenv.config({ path: `.env.${environment}` });
  if (result?.error) {
    // Non-fatal: `.env` is already loaded. `.env.<environment>` is optional.
  }
}
