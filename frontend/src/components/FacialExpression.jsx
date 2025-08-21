import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import axios from "axios";

function FacialExpression({ songs, setSongs }) {
  const videoRef = useRef(null);
  const [isDetecting, setIsDetecting] = useState(false); 
  const [currentMood, setCurrentMood] = useState(null);


  useEffect(() => {
    const loadModels = async () => {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
        await faceapi.nets.faceExpressionNet.loadFromUri('/models');
        console.log('Face-API models loaded.');
        startVideo(); 
      } catch (error) {
        console.error('Error loading models:', error);
      }
    };
    loadModels();

    return () => {
      const video = videoRef.current;
      if (video && video.srcObject) {
        const stream = video.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
        video.srcObject = null;
        console.log('Webcam stopped on unmount.');
      }
    };
  }, []); 

  // Start webcam
  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: {} })
      .then((stream) => {
        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          video.onloadedmetadata = () => {
            video.play();
            console.log('Webcam started.');
          };
        }
      })
      .catch((err) => console.error('Error accessing webcam:', err));
  };

  
  const handleDetectExpressions = async () => {
    const video = videoRef.current;
    if (!video) return;

    setIsDetecting(true);
    setCurrentMood(null);

    try {
      const detections = await faceapi
        .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (detections.length > 0) {
        const expressions = detections[0].expressions;
        const mood = Object.keys(expressions).reduce((a, b) =>
          expressions[a] > expressions[b] ? a : b
        );
       
        setCurrentMood(mood);
        
        axios.get(`http://localhost:3000/songs?mood=${mood}`)
          .then(response => {
            setSongs(response.data.songs);
            setIsDetecting(false); 
          })
          .catch(error => {
            console.error('Error fetching songs:', error);
            setCurrentMood("Error fetching songs"); 
            setIsDetecting(false);
          });
      } else {
        console.log("No face detected");
        setCurrentMood("No face detected"); 
        setIsDetecting(false);
      }
    } catch (error) {
      console.error("Error during face detection:", error);
      setCurrentMood("Detection error"); 
      setIsDetecting(false);
    }
  };

  return (
    <div className='w-full md:h-full  md:w-[50%] flex flex-col md:gap-10 gap-3 justify-center '>
      <video
        ref={videoRef}
        autoPlay 
        muted
        className='md:max-w-[70%] aspect-[12/8] rounded-lg object-cover border-2 border-[#FFB347] shadow-[0_0_25px_#FFB347]'
      />
      <div className='gap-10 flex w-full  items-center' > {/* Added w-full for better spacing */}
        <button
          onClick={handleDetectExpressions}
          className='bg-[#1e1a3f] border border-gray-700 sm:w-auto w-[50%] px-4 h-10 text-sm rounded text-white flex items-center justify-center' /* Added items-center justify-center for centering text */
          disabled={isDetecting} 
        >
          {isDetecting ? "Detecting..." : "Detect Mood"} 
        </button>

        {currentMood ? (
          <p className="text-white text-xl font-bold">
            Mood: {currentMood.charAt(0).toUpperCase() + currentMood.slice(1)} {/* Capitalize first letter */}
          </p>
        ) : (
          <p className="text-white sm:w-auto w-[50%] md:text-xl ">Mood: Not detected yet</p>
        )}
      </div>
    </div>
  );
}

export default FacialExpression;