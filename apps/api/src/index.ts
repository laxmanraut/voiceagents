import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import { env } from "./env.js";
import { registerHealthRoute } from "./routes/health.js";

const app = express();
app.use(express.json());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(pinoHttp({ level: env.LOG_LEVEL }));

const router = express.Router();
registerHealthRoute(router);

// Simple demo route
router.get("/api/info", (_req, res) => {
  res.json({
    name: "voice-saas-api",
    env: env.NODE_ENV,
    db: env.DATABASE_URL ? "configured" : "missing"
  });
});

app.use(router);

app.listen(env.API_PORT, env.API_HOST, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://${env.API_HOST}:${env.API_PORT}`);
});
