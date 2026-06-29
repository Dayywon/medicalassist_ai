import User from "../models/User.js";
import { generateToken } from "../utils/token.js";

const userPayload = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error("Name, email, and password are required.");
    }

    const exists = await User.findOne({ email });
    if (exists) {
      res.status(409);
      throw new Error("A user with this email already exists.");
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      user: userPayload(user),
      token: generateToken(user._id)
    });
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password.");
    }

    res.json({
      user: userPayload(user),
      token: generateToken(user._id)
    });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res) => {
  res.json({ user: userPayload(req.user) });
};
