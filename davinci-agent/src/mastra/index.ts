import { Mastra } from "@mastra/core";
import { LibSQLStore } from "@mastra/libsql";
import { davinciAgent } from "./agents/agent";

export const mastra = new Mastra({
  agents: { davinciAgent },
  storage: new LibSQLStore({
    id: 'store',
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!
  })
})