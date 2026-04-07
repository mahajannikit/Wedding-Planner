/* eslint-disable no-console */
/**
 * HTTP + Socket.IO bootstrap.
 * Loads env, connects MongoDB, then starts listening — so Express `app` is always a real Application instance.
 */
import "./config/dotenv";
import { createServer } from "http";

import debug from "debug";
import { connectDb } from "./config/db";
import app from "./app";
import socketManager from "./config/socketConfig";

const port = Number(process.env.PORT) || 1337;

const onError = (error, server) => {
  if (error.syscall !== "listen") {
    throw error;
  }
  const addr = server.address();
  const bind = typeof addr === "string" ? `pipe ${addr}` : `port ${port}`;
  switch (error.code) {
    case "EACCES":
      console.error(`\n\nError:\n>> ${bind} requires elevated privileges\n\n`);
      process.exit(1);
      break;
    case "EADDRINUSE":
      console.error(`\n\nError:\n>> ${bind} is already in use\n\n`);
      process.exit(1);
      break;
    default:
      throw error;
  }
};

const onListening = (server) => {
  const addr = server.address();
  const bind = typeof addr === "string" ? `pipe ${addr}` : `port ${port}`;
  debug(`\n\nDebug:\n>> Listening on ${bind}\n\n`);
};

async function bootstrap() {
  try {
    await connectDb();
  } catch (err) {
    console.error("Failed to connect to MongoDB. Server will not start.", err?.message || err);
    process.exit(1);
  }

  const server = createServer(app);

  socketManager.init(server);

  server.on("error", (err) => onError(err, server));
  server.on("listening", () => onListening(server));

  server.listen(port, () => {
    console.log(`\n\nServer Started:\n>> http://localhost:${port}\n`);
  });
}

bootstrap();
