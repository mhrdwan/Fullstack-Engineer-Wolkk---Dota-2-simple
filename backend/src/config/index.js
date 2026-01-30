import dotenv from "dotenv";

dotenv.config();

export const konfigurasi = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  database: {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    name: process.env.DB_NAME || "dota2_db",
  },
};
