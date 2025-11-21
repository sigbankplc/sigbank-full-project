import dotenv from "dotenv";
dotenv.config();

export default {
  mongoURI: process.env.MONGO_URI || "mongodb://localhost:27017/sigbank",
  jwtSecret: process.env.JWT_SECRET || "SUPER_SECRET_KEY"
};
