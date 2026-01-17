import express, { type Express } from "express";
import cors from "cors";

import config from "./config/env.ts";
import connectDB from "./config/db.ts";
import apiRouter from "./routes/api-route.ts";

const app: Express = express();

connectDB();

const PORT: number = config.PORT || 3000;

app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api", apiRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
