import User from "../models/User.js";

export const getProfile = async (req, res) => {
    res.status(200).json(req.user);
};

export const updateProfile = async (req, res) => {
    try{
        const { name, email } = req.body;
        const user = await User.findById(req.user._id); 
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (email && email !== user.email) {
            const emailExists = await User.findOne({ email });
            if (emailExists) {
                return res.status(400).json({ message: "This email is already in use by another account" });
            }
        }
        if (name) user.name = name;
        if (email) user.email = email;
        const updatedUser = await user.save();
        updatedUser.password = undefined;
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};