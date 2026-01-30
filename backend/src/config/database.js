import { Sequelize } from "sequelize";
import { konfigurasi } from "./index.js";

const sequelize = new Sequelize(
  konfigurasi.database.name,
  konfigurasi.database.user,
  konfigurasi.database.password,
  {
    host: konfigurasi.database.host,
    port: konfigurasi.database.port,
    dialect: "postgres",
    logging: konfigurasi.nodeEnv === "development" ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
);

// Test koneksi
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Terhubung ke database PostgreSQL (Sequelize)");
  } catch (error) {
    console.error("❌ Koneksi database gagal:", error.message);
  }
};

testConnection();

export default sequelize;
