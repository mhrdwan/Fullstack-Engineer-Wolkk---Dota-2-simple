import express from "express";
import cors from "cors";
import { konfigurasi } from "./config/index.js";
import routes from "./routes/index.js";
import { loggingMiddleware, errorHandler } from "./middlewares/index.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggingMiddleware);

app.get("/", (req, res) => {
  res.json({
    sukses: true,
    pesan: "Selamat datang di API Backend",
  });
});

app.use("/api", routes);

app.use(errorHandler);

app.listen(konfigurasi.port, () => {
  console.log(`🚀 Server berjalan di port ${konfigurasi.port}`);
});
