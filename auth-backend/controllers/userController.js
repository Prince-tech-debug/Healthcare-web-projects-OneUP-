import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import asyncHandler from 'express-async-handler';

const signupUser = asyncHandler(async (req, res) => {
  const { 
    fullName, 
    email, 
    password, 
    role, 
    specialization, 
    licenseNumber 
  } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  const user = await User.create({
    fullName,
    email,
    password,
    role,
    specialization: role === 'doctor' ? specialization : undefined,
    licenseNumber: role === 'doctor' ? licenseNumber : undefined,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
      specialization: user.specialization,
      licenseNumber: user.licenseNumber,
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});


const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
      specialization: user.specialization,
      licenseNumber: user.licenseNumber,
    });
  } else {
  res.status(401);
    throw new Error('Invalid email or password');
  }
});


const updateUserProfile = asyncHandler(async (req, res) => {
const user = await User.findById(req.user._id);

  if (user) {
    
    user.fullName = req.body.fullName;
    user.email = req.body.email;
    if (user.role === 'doctor') {
      user.specialization = req.body.specialization;
      user.licenseNumber = req.body.licenseNumber;
    }

    const updatedUser = await user.save();
    
    
    const token = req.headers.authorization.split(' ')[1];

    
    res.json({
      _id: updatedUser._id,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      role: updatedUser.role,
      token: token, // This line ensures the token is not lost
      specialization: updatedUser.specialization,
      licenseNumber: updatedUser.licenseNumber,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});


const updateUserPassword = asyncHandler(async (req, res) => {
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
});

export {
  signupUser,
  loginUser,
  updateUserProfile,
  updateUserPassword
};