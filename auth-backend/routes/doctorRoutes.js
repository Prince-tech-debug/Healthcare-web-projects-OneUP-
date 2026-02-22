import express from 'express';
import User from '../models/User.js';
import asyncHandler from 'express-async-handler'; 

const router = express.Router();


router.get('/', asyncHandler(async (req, res) => {
  try {
    
    const doctors = await User.find({ role: 'doctor' })
      .select('fullName specialization'); 

    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Could not fetch doctors.' });
  }
}));

export default router;