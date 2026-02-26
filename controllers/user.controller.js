import { User } from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

const registerUser = async (req, res) => {
    
    try {
        const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: "Please provide all required fields" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
    }
    const user = await User.create({
        name,
        email,
        password
    });
    res.status(201).json({
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
         message: "User registered successfully",
         token: generateToken(user._id),
    });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Please provide email and password" });
    }
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid password" });
    }
    res.status(200).json({
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
         message: "User logged in successfully",
            token: generateToken(user._id),
        }
    );
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

const profile = async (req, res) => {
    res.json(req.user);
};

export { registerUser, loginUser, profile };