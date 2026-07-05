const User = require('../models/User');
const { uploadToCloudinary } = require('../utils/cloudinary');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, city, bio, phone } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = name || user.name;
    user.city = city || user.city;
    user.bio = bio || user.bio;
    user.phone = phone || user.phone;

    if (req.file) {
      user.avatar = await uploadToCloudinary(req.file.path);
    }

    await user.save();
    return res.json({
        id: user._id,
        name: user.name,
        email: user.email,
        city: user.city,
        avatar: user.avatar,
        bio: user.bio,
        phone: user.phone,
        role: user.role
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getUserProfileById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        return res.json(user);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error', error: err.message });
    }
};
