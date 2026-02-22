import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AgoraRTC from 'agora-rtc-sdk-ng';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Mic, MicOff, Video, VideoOff, PhoneOff } from 'lucide-react';

const BASE_URL = 'http://localhost:5000';

const VideoCallRoom = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const { user, token: authToken } = useAuth();

  const agoraClient = useRef(null);
  const [agoraConfig, setAgoraConfig] = useState(null);
  const [localTracks, setLocalTracks] = useState({ video: null, audio: null });
  const [remoteUsers, setRemoteUsers] = useState([]);
  
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);

  const localPlayerRef = useRef(null);

  useEffect(() => {
    const getAgoraToken = async () => {
      try {
        const config = { headers: { 'Authorization': `Bearer ${authToken}` } };
        const { data } = await axios.get(
          `${BASE_URL}/api/appointments/call-token/${appointmentId}`, 
          config
        );
        setAgoraConfig(data);
      } catch (error) {
        toast.error('Failed to join call. Unauthorized or invalid link.');
        navigate('/dashboard');
      }
    };
    if (authToken) {
      getAgoraToken();
    }
  }, [appointmentId, authToken, navigate]);

  useEffect(() => {
    if (!agoraConfig || !user) return;

    const { appId, token, channel } = agoraConfig;
    
    agoraClient.current = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });

    agoraClient.current.on('user-published', async (remoteUser, mediaType) => {
      await agoraClient.current.subscribe(remoteUser, mediaType);
      if (mediaType === 'video') {
        setRemoteUsers((prev) => [...prev, remoteUser]);
      }
      if (mediaType === 'audio') {
        remoteUser.audioTrack.play();
      }
    });

    agoraClient.current.on('user-unpublished', (remoteUser, mediaType) => {
      if (mediaType === 'video') {
        setRemoteUsers((prev) => prev.filter((u) => u.uid !== remoteUser.uid));
      }
    });

    const joinAndPublish = async () => {
      try {
        await agoraClient.current.join(appId, channel, token, user._id);
        
        const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();
        const videoTrack = await AgoraRTC.createCameraVideoTrack();

        setLocalTracks({ video: videoTrack, audio: audioTrack });
        
        if (localPlayerRef.current) {
          videoTrack.play(localPlayerRef.current);
        }

        await agoraClient.current.publish([audioTrack, videoTrack]);
      } catch (error) {
        console.error('Agora join failed', error);
        toast.error('Could not connect to video service.');
      }
    };

    joinAndPublish();

    return () => {
      localTracks.audio?.close();
      localTracks.video?.close();
      agoraClient.current?.leave();
    };
  }, [agoraConfig, user]);

  const handleLeave = () => {
    localTracks.audio?.close();
    localTracks.video?.close();
    agoraClient.current?.leave();
    navigate(user.role === 'doctor' ? '/doctor/dashboard' : '/dashboard');
  };

  const toggleMic = async () => {
    if (localTracks.audio) {
      await localTracks.audio.setMuted(isMicOn);
      setIsMicOn(!isMicOn);
    }
  };

  const toggleCamera = async () => {
    if (localTracks.video) {
      await localTracks.video.setMuted(isCameraOn);
      setIsCameraOn(!isCameraOn);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <h1 className="text-center text-2xl font-bold p-4">Video Call</h1>
      
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
        {remoteUsers.map(remoteUser => (
          <div key={remoteUser.uid} className="bg-black rounded-lg overflow-hidden">
            <h2 className="text-center p-2">Participant</h2>
            <RemoteUserPlayer remoteUser={remoteUser} />
          </div>
        ))}
        
        <div className="bg-black rounded-lg overflow-hidden relative">
          <h2 className="text-center p-2">You ({user.fullName})</h2>
          <div ref={localPlayerRef} className="w-full h-full" style={{ height: '90%' }}></div>
        </div>
      </div>

      <div className="bg-gray-800 p-4 flex justify-center items-center gap-4">
        <button onClick={toggleMic} className={`p-3 rounded-full ${isMicOn ? 'bg-gray-600' : 'bg-red-600'}`}>
          {isMicOn ? <Mic /> : <MicOff />}
        </button>
        <button onClick={toggleCamera} className={`p-3 rounded-full ${isCameraOn ? 'bg-gray-600' : 'bg-red-600'}`}>
          {isCameraOn ? <Video /> : <VideoOff />}
        </button>
        <button onClick={handleLeave} className="p-3 rounded-full bg-red-700">
          <PhoneOff />
        </button>
      </div>
    </div>
  );
};

const RemoteUserPlayer = ({ remoteUser }) => {
  const playerRef = useRef(null);

  useEffect(() => {
    if (remoteUser.videoTrack && playerRef.current) {
      remoteUser.videoTrack.play(playerRef.current);
    }
    return () => {
      remoteUser.videoTrack?.stop();
    };
  }, [remoteUser]);

  return <div ref={playerRef} className="w-full h-full" style={{ height: '90%' }}></div>;
};

export default VideoCallRoom;