import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Tes endpoint
app.get("/", (req, res) => {
  res.send("Server running successfully 🚀");
});

// Port dari .env
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
