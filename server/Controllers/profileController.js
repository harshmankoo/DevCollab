import User from "../models/User.js";
import cloudinary from "../utils/cloudinary.js";
import streamifier from "streamifier";


// ====================
// GET PROFILE
// ====================

export const getProfile = async (req, res) => {
    try {
        console.log("🚀 GET PROFILE HIT");

        res.status(200).json(req.user);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "devcollab-profile",
            },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );

        streamifier.createReadStream(fileBuffer).pipe(stream);
    });
};
// ====================
// UPDATE PROFILE
// ====================

export const updateProfile = async (req, res) => {

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    try {
        const {
            name,
            role,
            bio,
            skills,
        } = req.body;

        const user = await User.findById(req.user._id);

        let avatarUrl;

        if (req.file) {
            const uploadedImage = await uploadToCloudinary(
                req.file.buffer
            );

            avatarUrl = uploadedImage.secure_url;

            console.log("CLOUDINARY URL:", avatarUrl);
        }

        // --------------------
        // Upload Avatar
        // --------------------


        // --------------------
        // Update Profile Data
        // --------------------

        user.name = name || user.name;
        user.role = role || user.role;
        user.bio = bio || user.bio;

        if (avatarUrl) {
            user.avatar = avatarUrl;
        }

        if (skills) {
            user.skills =
                typeof skills === "string"
                    ? JSON.parse(skills)
                    : skills;
        }

        await user.save();

        res.status(200).json({
            message: "Profile Updated Successfully",
            user,
        });
    } catch (error) {
        console.log("PROFILE UPDATE ERROR:", error);

        res.status(500).json({
            message: error.message,
        });
    }
};