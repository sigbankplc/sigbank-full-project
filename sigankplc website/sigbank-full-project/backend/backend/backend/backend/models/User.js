import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  fullName: String,
  email: { type: String, unique: true },
  password: String,
  balance: { type: Number, default: 5000 }
});

export default mongoose.model("User", UserSchema);

