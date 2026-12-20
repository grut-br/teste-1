import crypto from "node:crypto";
import { createServiceHubServer } from "./http/server.js";
import { createStructuredLogger } from "./infrastructure/logger.js";
import { SqliteServiceHubRepository } from "./infrastructure/sqlite-repository.js";

function resolveTokenSecret(): string {
  const configured = process.env.SERVICEHUB_TOKEN_SECRET?.trim();
  if (configured && configured.length >= 32) {
    return configured;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SERVICEHUB_TOKEN_SECRET (min 32 chars) is required when NODE_ENV=production.",
    );
  }

  return crypto.randomBytes(32).toString("hex");
}

function main(): void {
  const logger = createStructuredLogger();
  const port = Number.parseInt(process.env.PORT ?? "4100", 10);
  const dbPath = process.env.SERVICEHUB_DB_PATH?.trim() || ":memory:";
  const tokenSecret = resolveTokenSecret();

  const repository = new SqliteServiceHubRepository(dbPath);
  const server = createServiceHubServer({
    repository,
    tokenSecret,
    logger,
  });

  server.listen(Number.isFinite(port) ? port : 4100, "127.0.0.1", () => {
    const address = server.address();
    const activePort =
      typeof address === "object" && address !== null ? address.port : port;
    logger.info("servicehub.started", {
      port: activePort,
      persistence: dbPath === ":memory:" ? "sqlite-memory" : "sqlite-file",
    });
  });

  const shutdown = (): void => {
    server.close(() => {
      repository.close();
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main();
