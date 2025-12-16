import express from "express";
import cors from "cors";
import "dotenv/config";

import { healthRouter } from "./routes/health.js";
import { settingsRouter } from "./routes/settings.js";
import { progressRouter } from "./routes/progress.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/health", healthRouter);
app.use("/settings", settingsRouter);
app.use("/progress", progressRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ API running on http://localhost:${PORT}`));
