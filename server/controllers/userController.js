const User = require('../models/User');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;

      if (req.body.password) {
        const bcrypt = require('bcryptjs');
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(req.body.password, salt);
      }

      if (user.role === 'employer') {
        user.companyName = req.body.companyName || user.companyName;
        user.companyDescription = req.body.companyDescription || user.companyDescription;
        user.companyWebsite = req.body.companyWebsite || user.companyWebsite;
      }

      if (user.role === 'candidate') {
        user.skills = req.body.skills ? req.body.skills.split(',').map(s => s.trim()) : user.skills;
        user.bio = req.body.bio || user.bio;
        if (req.file) {
          user.resumeUrl = `/uploads/${req.file.filename}`;
        }
      }

      const updatedUser = await user.save();

      res.status(200).json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        resumeUrl: updatedUser.resumeUrl,
        companyName: updatedUser.companyName,
      });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  updateProfile,
};
