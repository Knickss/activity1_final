import { type Config } from "drizzle-kit";

import { env } from "samplefinal/env";

export default {
  schema: "./src/server/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
  tablesFilter: ["template1_*"],
} satisfies Config;
