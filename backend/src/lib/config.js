import dotenv from "dotenv";

dotenv.config();

export const isProduction =
  process.env.NODE_ENV === "production" || Boolean(process.env.RAILWAY_ENVIRONMENT);

export const getAllowedOrigins = () => {
  const origins = new Set(["http://localhost:5173"]);

  if (process.env.CLIENT_URL) {
    origins.add(process.env.CLIENT_URL.replace(/\/$/, ""));
  }

  if (process.env.RAILWAY_PUBLIC_DOMAIN) {
    origins.add(`https://${process.env.RAILWAY_PUBLIC_DOMAIN}`);
  }

  return [...origins];
};

export const corsOrigin = (origin, callback) => {
  if (!origin || getAllowedOrigins().includes(origin)) {
    callback(null, true);
    return;
  }

  callback(null, false);
};
