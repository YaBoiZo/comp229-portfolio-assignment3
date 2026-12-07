import { spawn } from "node:child_process";
import { once } from "node:events";
import { MongoMemoryServer } from "mongodb-memory-server";

const port = "4174";
const mongo = await MongoMemoryServer.create();
const runEnvironment = {
  ...process.env,
  NODE_ENV: "production",
  PORT: port,
  CLIENT_ORIGIN: `http://localhost:${port}`,
  MONGODB_URI: mongo.getUri(),
  MONGODB_DB: "PortfolioLab4Test",
  JWT_SECRET: "isolated-lab4-test-only",
  ADMIN_EMAIL: "admin@example.com",
  ADMIN_PASSWORD: "isolated-lab4-test-only",
};
const run = (file) =>
  spawn(process.execPath, [file], { env: runEnvironment, stdio: "inherit" });

let server;
try {
  const [seedStatus] = await once(run("scripts/seed.mjs"), "exit");
  if (seedStatus !== 0) throw new Error("Could not seed the test database.");

  server = run("production.js");
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.once(signal, () => server.kill("SIGTERM"));
  }
  const [status] = await once(server, "exit");
  process.exitCode = status ?? 1;
} finally {
  await mongo.stop();
}
