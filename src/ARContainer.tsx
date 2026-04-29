import React, { useEffect, useRef, useState } from 'react';
import { FaceMesh, Results } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';
import { masks } from './Masks';
import { motion, AnimatePresence } from 'framer-motion';

export default function ARContainer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [faceData, setFaceData] = useState<{ x: number, y: number, width: number, height: number, angle: number } | null>(null);
  const [currentMaskIndex, setCurrentMaskIndex] = useState(0);

  useEffect(() => {
    if (!videoRef.current || !containerRef.current) return;

    const faceMesh = new FaceMesh({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
      }
    });

    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });

    faceMesh.onResults((results: Results) => {
      // Hide loader once we start getting results
      setIsInitializing(false);

      if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
        const landmarks = results.multiFaceLandmarks[0];
        
        // Bounding box of face
        const xs = landmarks.map(l => l.x);
        const ys = landmarks.map(l => l.y);
        
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);
        
        // Calculate roll angle based on outer eyes
        const leftEye = landmarks[33];   // left eye outer corner
        const rightEye = landmarks[263]; // right eye outer corner
        const dx = rightEye.x - leftEye.x;
        const dy = rightEye.y - leftEye.y;
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        
        // Use bounding box for size, expanded to fully cover the face and match proportions
        const maskWidth = (maxX - minX) * 2.8; 
        const maskHeight = (maxY - minY) * 1.3;
        
        // Center the mask based on the overall face bounding box
        // Shift slightly up (in Y) to cover the forehead properly since mesh ends at hairline
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2 - 0.08;
        
        setFaceData({
          x: cx,
          y: cy,
          width: maskWidth,
          height: maskHeight,
          angle: angle
        });
      } else {
        setFaceData(null);
      }
    });

    const camera = new Camera(videoRef.current, {
      onFrame: async () => {
        if (videoRef.current) {
          await faceMesh.send({ image: videoRef.current });
        }
      },
      width: 640,
      height: 480,
      facingMode: 'user'
    });

    camera.start();

    return () => {
      camera.stop();
      faceMesh.close();
    };
  }, []);

  const changeMask = () => {
    setCurrentMaskIndex((prev) => (prev + 1) % masks.length);
  };

  const ActiveMask = masks[currentMaskIndex].component;

  return (
    <div 
      className="relative w-full h-full bg-neutral-900 overflow-hidden" 
      ref={containerRef}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        playsInline
        muted
        style={{ transform: 'scaleX(-1)' }} // Mirror the video for front-facing natural look
      />

      {isInitializing && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#fdfcf7] z-20 pointer-events-none">
          <div className="flex flex-col items-center w-full max-w-xs px-6">
            <div className="w-12 h-12 border-4 border-[#e5e2d9] border-t-[#8c2a2a] rounded-full animate-spin mb-4"></div>
            <p className="text-[#8c2a2a] font-serif uppercase tracking-widest text-xs mb-4">启动神经识别中...</p>
            <div className="w-full h-1 bg-[#e5e2d9] rounded-full overflow-hidden">
              <motion.div 
                 className="h-full bg-[#8c2a2a]"
                 initial={{ width: "0%" }}
                 animate={{ width: "100%" }}
                 transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
              />
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </div>
      )}

      {!isInitializing && (
        <div className="absolute bottom-12 inset-x-0 flex justify-center z-30 pointer-events-auto">
          <div className="bg-white/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/40 shadow-xl flex flex-col items-center gap-4">
             <div className="text-[10px] font-sans uppercase tracking-[.2em] text-[#3d3d33] font-bold">Face Changing Control</div>
             <button 
                onClick={(e) => {
                  e.stopPropagation();
                  changeMask();
                }}
                className="w-16 h-16 rounded-full border-[3px] border-[#8c2a2a] bg-[#fdfcf7] shadow-inner flex items-center justify-center active:scale-90 transition-all hover:bg-[#f7f5ef]"
             >
                <div className="w-12 h-12 rounded-full bg-[#8c2a2a] shadow-sm"></div>
             </button>
          </div>
        </div>
      )}

      {/* Mask Overlay */}
      {faceData && (
        <div 
          className="absolute z-10 pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
          style={{
            // Note: because the video is flipped scaleX(-1), we need to flip the X coordinate as well
            left: `${(1 - faceData.x) * 100}%`,
            top: `${faceData.y * 100}%`,
            width: `${faceData.width * 100}%`,
            height: `${faceData.height * 100}%`,
            transform: `translate(-50%, -50%) rotate(${-faceData.angle}deg)`, 
            // -angle because video is mirrored
            transition: 'all 0.05s linear' // smooth jitter
          }}
        >
          <AnimatePresence mode="wait">
             {/* The wait mode with tiny duration gives a flash "Che lian" effect! */}
             <motion.div
               key={currentMaskIndex}
               initial={{ opacity: 0, scale: 1.1, rotate: -15 }}
               animate={{ opacity: 1, scale: 1, rotate: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 30 }}
               transition={{ duration: 0.12 }}
               className="w-full h-full flex justify-center items-center"
             >
               {/* Make the SVG completely stretch to our precise bounding box */}
               <ActiveMask className="w-full h-full opacity-95" preserveAspectRatio="none" />
             </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
