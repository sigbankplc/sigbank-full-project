import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config.js";

export const signup = async (req, res) => {
  const { fullName, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.json({ msg: "Email already exists" });

  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    fullName,
    email,
    password: hash
  });

  res.json({ msg: "Account created" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ msg: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.json({ msg: "Invalid password" });

  const token = jwt.sign({ userId: user._id }, config.jwtSecret);

  res.json({
    token,
    user: {
      fullName: user.fullName,
      email: user.email,
      balance: user.balance
    }
  });
};
