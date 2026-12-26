import { Mastra } from "@mastra/core";
import { LibSQLStore } from "@mastra/libsql";
import { davinciAgent } from "./agents/agent";
import { VercelDeployer } from "@mastra/deployer-vercel";

export const mastra = new Mastra({
  agents: { davinciAgent },
  storage: new LibSQLStore({
    id: 'store',
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!,
  }),
  server: {
    port: 4111,
    timeout: 300_000,
    drainTimeout: 60_000
  },
  deployer: new VercelDeployer({ maxDuration: 600 }),
})