import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiIntegration from "./route/api.route.js"

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// POST route to test all three APIs
app.use("/api/ai",apiIntegration)

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
