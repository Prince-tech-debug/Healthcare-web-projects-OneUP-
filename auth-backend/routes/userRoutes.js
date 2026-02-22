import express from 'express';
import asyncHandler from 'express-async-handler';
import { signupUser, loginUser } from '../controllers/userController.js';
import protect from '../middleware/authMiddleware.js';

import User from '../models/User.js';


const router = express.Router();

router.post('/signup', signupUser);
router.post('/login', loginUser);

router.put('/profile', protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.fullName = req.body.fullName || user.fullName;
    user.email = req.body.email || user.email;
    if (user.role === 'doctor') {
      user.specialization = req.body.specialization || user.specialization;
      user.licenseNumber = req.body.licenseNumber || user.licenseNumber;
    }

    const updatedUser = await user.save();

    
    res.json({
      _id: updatedUser._id,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      role: updatedUser.role,
      specialization: updatedUser.specialization,
      licenseNumber: updatedUser.licenseNumber,
      token: req.token, // Send back the same token
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
}));


router.put('/profile/password', protect, asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id);

  if (user && (await user.matchPassword(currentPassword))) {
    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } else {
    res.status(401);
    throw new Error('Invalid current password');
  }
}));

export default router;