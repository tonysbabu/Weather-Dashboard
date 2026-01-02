import express from "express";
import dotenv from "dotenv";
import weatherRoutes from "./src/api/weatherRoutes.js";

dotenv.config();

const PORT = 5000;

const app = express();

app.use("/api/weather", weatherRoutes);

app.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}/`);
});
