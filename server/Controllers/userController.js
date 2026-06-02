import User from "../models/User.js";


// GET CURRENT LOGGED IN USER
export const getCurrentUser = async (req, res) => {
  try {

    const user = await User.findById(req.user._id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// UPDATE USER PROFILE
export const updateProfile = async (req, res) => {
  try {

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // UPDATE USER DATA
    user.name = req.body.name || user.name;

    user.email = req.body.email || user.email;

    user.avatar = req.body.avatar || user.avatar;

    // SAVE UPDATED USER
    const updatedUser = await user.save();

    res.status(200).json({
      message: "Profile Updated Successfully",

      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        avatar: updatedUser.avatar,
        workspaceId: updatedUser.workspaceId,
      },
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};