import express from "express";
import dotenv from "dotenv";
import fileRouter from "./src/routes/multifiles.routes.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api", fileRouter);

app.get("/", (req, res) => {
  res.send("Server is running...");
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
