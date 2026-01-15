import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'turso',
  dbCredentials: {
    url: "libsql://shorty-admildo.aws-us-east-1.turso.io",
    authToken: "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3NjgyOTgyMDgsImlkIjoiZjc3ZGNiZTgtMzk0NC00NWM4LWE0MzAtNmNlYmMzOWJhODA2IiwicmlkIjoiMDkzNGQwYTgtNzBhZi00MGQ3LTk5NTktODczYzgyMGI1YzcyIn0.V9WPynE9aseOspuwdOT7feSzph9zxxR98uEn-wOKfH_EwBQZQTcWv_wuGpscvjSpARWnbsJ6zf7tMJRkpN1jCQ",
  },
});
