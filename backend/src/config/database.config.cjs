require("dotenv").config();

module.exports = {
  sandbox: {
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "sandbox456",
    database: process.env.DB_NAME || "dota2_sandbox_db",
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5433,
    dialect: "postgres",
    logging: false,
  },
  production: {
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "sandbox456",
    database: process.env.DB_NAME || "dota2_sandbox_db",
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5433,
    dialect: "postgres",
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
};
