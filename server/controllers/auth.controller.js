import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { generateToken } from "../utils/jwt.js";

export const registerUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            email,
            password: hashedPassword,
        });
        const token = generateToken(user._id);

        return res.status(201).json({
            message: "User registered successfully",
            token,
            userId: user._id,
        });
    } catch (err) {
        return res.status(500).json({
            message: "Register error",
            error: err.message,
        });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = generateToken(user._id);

        return res.json({
            message: "Login successful",
            token,
            userId: user._id,
        });
    } catch (err) {
        return res.status(500).json({
            message: "Login error",
            error: err.message,
        });
    }
};
