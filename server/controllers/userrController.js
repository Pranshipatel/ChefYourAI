const User = require("../models/User.model");

const getUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Fetch user from Database directly (no Redis)
    const user = await User.findById(userId).select("-password -refreshToken");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Return the user profile as response
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

module.exports = { getUserProfile };
