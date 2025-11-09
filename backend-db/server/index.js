// Wit Rich Text Editor
import express from "express";
import { connection, } from "./postgres/postgres.js";
// import userRouter from "./view/User-routes.js";
import todoRouter from "./view/Todo-routes.js";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors());
// app.use('/user', userRouter);
app.use('/todos', todoRouter);

const PORT = 8000;

app.listen(PORT, () => {
  console.log(`Server Is Running on port ${PORT}`);
});

// Database connection (outside sync)
connection();


