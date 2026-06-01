import express from "express";
const app = express();

import bodyParser from "body-parser";
app.use(bodyParser.json());

import authRouter from "./routes/authRoutes.js";
app.use("/api", authRouter);

import taskRouter from "./routes/taskRoutes.js";
app.use("/api", taskRouter);

import "./config/db.js";
const port = 3001;

app.listen(port, () => {
  console.log(`Сервер запущено на http://localhost:${port}`);
});
