import express from 'express';
import asyncHandler from 'express-async-handler';
import Appointment from '../models/Appointment.js';
import User from '../models/User.js';
import protect from '../middleware/authMiddleware.js';
import { v4 as uuidv4 } from 'uuid';
import agoraToken from 'agora-token';
const { RtcTokenBuilder, RtcRole } = agoraToken;

const router = express.Router();

router.post('/', protect, asyncHandler(async (req, res) => {
  const { doctorId, date, time, reason, mode } = req.body;
  const patientId = req.user.id; 

  if (!doctorId || !date || !time || !reason || !mode) {
    res.status(400);
    throw new Error('Please fill in all required fields');
  }

  let videoChannel = null;
  if (mode === 'Online') {
    videoChannel = uuidv4();
  }

  try {
    const appointment = new Appointment({
      patient: patientId,
      doctor: doctorId,
      date: new Date(date),
      time,
      reason,
      mode,
      status: 'Pending',
      videoCallChannel: videoChannel,
    });

    const createdAppointment = await appointment.save();
    res.status(201).json(createdAppointment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create appointment' });
  }
}));

router.get('/doctor', protect, asyncHandler(async (req, res) => {
  if (req.user.role !== 'doctor') {
    return res.status(403).json({ message: 'Not authorized, not a doctor' });
  }
  
  try {
    const appointments = await Appointment.find({ doctor: req.user.id })
      .populate('patient', 'fullName email')
      .sort({ date: 1 }); 

    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error: Could not fetch appointments.' });
  }
}));

router.get('/my-appointments', protect, asyncHandler(async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user.id })
      .populate('doctor', 'fullName specialization')
      .sort({ date: 1 });
    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error: Could not fetch appointments.' });
  }
}));

router.get('/call-token/:appointmentId', protect, asyncHandler(async (req, res) => {
  const { appointmentId } = req.params;
  const loggedInUserId = req.user._id.toString();

  const appointment = await Appointment.findById(appointmentId);
  if (!appointment) {
    res.status(404);
    throw new Error('Appointment not found');
  }

  if (appointment.mode !== 'Online' || !appointment.videoCallChannel) {
    res.status(400);
    throw new Error('This appointment is not a video call.');
  }

  const isPatient = appointment.patient.toString() === loggedInUserId;
  const isDoctor = appointment.doctor.toString() === loggedInUserId;

  if (!isPatient && !isDoctor) {
    res.status(403);
    throw new Error('User is not authorized to join this call');
  }

  const APP_ID = process.env.AGORA_APP_ID;
  const APP_CERTIFICATE = process.env.AGORA_APP_CERTIFICATE;
  const channelName = appointment.videoCallChannel;
  
  if (!APP_ID || !APP_CERTIFICATE) {
    res.status(500);
    throw new Error('Agora credentials not configured on server');
  }

  const uid = 0;
  const role = RtcRole.PUBLISHER;
  const expirationTimeInSeconds = 3600;
  const currentTimeStamp = Math.floor(Date.now() / 1000);
  const privilegeExpiredTs = currentTimeStamp + expirationTimeInSeconds;

  const agoraToken = RtcTokenBuilder.buildTokenWithUid(
    APP_ID,
    APP_CERTIFICATE,
    channelName,
    uid,
    role,
    privilegeExpiredTs
  );

  res.json({
    appId: APP_ID,
    token: agoraToken,
    channel: channelName
  });
}));

export default router;