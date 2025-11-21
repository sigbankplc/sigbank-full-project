import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import config from "./config.js";

import authRoutes from "./routes/authRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import transferRoutes from "./routes/transferRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(config.mongoURI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/transfer", transferRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
