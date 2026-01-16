import express, { type Request, type Response } from "express";

import config from "./config/env.ts";
import connectDB from "./config/db.ts";
import apiRouter from "./routes/api-route.ts";

const app = express();

connectDB()

const PORT: number = config.PORT || 3000;

app.use('/api', apiRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
