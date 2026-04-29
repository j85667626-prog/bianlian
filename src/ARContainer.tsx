import React, { useEffect, useRef, useState } from 'react';
import { FaceMesh, Results } from '@mediapipe/face_mesh';
import { masks } from './Masks';
import { motion, AnimatePresence } from 'framer-motion';

type FaceData = {
  x: number;
  y: number;
  width: number;
  height: number;
  angle: number;
};

type Size = {
  width: number;
  height: number;
};

const MASK_ASPECT_RATIO = 100 / 140;

export default function ARContainer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [faceData, setFaceData] = useState<FaceData | null>(null);
  const [currentMaskIndex, setCurrentMaskIndex] = useState(0);
  const [containerSize, setContainerSize] = useState<Size>({ width: 0, height: 0 });
  const [videoSize, setVideoSize] = useState<Size>({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const updateContainerSize = () => {
      if (!containerRef.current) return;
      setContainerSize({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      });
    };

    updateContainerSize();

    const resizeObserver = new ResizeObserver(updateContainerSize);
    resizeObserver.observe(containerRef.current);
    window.addEventListener('orientationchange', updateContainerSize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('orientationchange', updateContainerSize);
    };
  }, []);

  useEffect(() => {
    if (!videoRef.current || !containerRef.current) return;

    const videoElement = videoRef.current;
    let stream: MediaStream | null = null;
    let frameId: number | null = null;
    let isActive = true;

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
      setCameraError(null);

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
        
        const faceWidth = maxX - minX;
        const faceHeight = maxY - minY;

        // Keep the opera mask proportions stable instead of stretching the SVG to an oversized box.
        const maskHeight = faceHeight * 1.55;
        const maskWidth = Math.max(faceWidth * 1.18, maskHeight * MASK_ASPECT_RATIO);
        
        // Center the mask based on the overall face bounding box
        // Shift slightly up so the mask covers the forehead without floating too high on mobile.
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2 - 0.035;
        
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

    const updateVideoSize = () => {
      if (!videoElement.videoWidth || !videoElement.videoHeight) return;
      setVideoSize({
        width: videoElement.videoWidth,
        height: videoElement.videoHeight,
      });
    };

    videoElement.addEventListener('loadedmetadata', updateVideoSize);
    videoElement.addEventListener('resize', updateVideoSize);

    const startCamera = async () => {
      try {
        const mediaDevices = navigator.mediaDevices;
        if (!mediaDevices?.getUserMedia) {
          throw new Error(
            window.isSecureContext
              ? '当前浏览器环境不支持摄像头调用。'
              : '当前页面不是安全上下文，手机浏览器下摄像头通常需要 HTTPS 或 localhost。'
          );
        }

        stream = await mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 720 },
            height: { ideal: 960 },
          },
          audio: false,
        });

        if (!isActive) return;

        videoElement.srcObject = stream;
        await videoElement.play();
        updateVideoSize();

        const processFrame = async () => {
          if (!isActive) return;

          if (videoElement.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
            await faceMesh.send({ image: videoElement });
          }

          frameId = window.requestAnimationFrame(() => {
            void processFrame();
          });
        };

        void processFrame();
      } catch (error) {
        console.error('Failed to start camera', error);
        setCameraError(error instanceof Error ? error.message : '摄像头启动失败。');
        setIsInitializing(false);
      }
    };

    void startCamera();

    return () => {
      isActive = false;
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      videoElement.pause();
      videoElement.srcObject = null;
      videoElement.removeEventListener('loadedmetadata', updateVideoSize);
      videoElement.removeEventListener('resize', updateVideoSize);
      faceMesh.close();
    };
  }, []);

  const changeMask = () => {
    setCurrentMaskIndex((prev) => (prev + 1) % masks.length);
  };

  const ActiveMask = masks[currentMaskIndex].component;
  const hasVideoMetrics = containerSize.width > 0 && containerSize.height > 0 && videoSize.width > 0 && videoSize.height > 0;

  let overlayStyle: React.CSSProperties | undefined;
  if (faceData && hasVideoMetrics) {
    const scale = Math.max(
      containerSize.width / videoSize.width,
      containerSize.height / videoSize.height
    );
    const renderWidth = videoSize.width * scale;
    const renderHeight = videoSize.height * scale;
    const offsetX = (containerSize.width - renderWidth) / 2;
    const offsetY = (containerSize.height - renderHeight) / 2;

    overlayStyle = {
      left: `${offsetX + renderWidth * (1 - faceData.x)}px`,
      top: `${offsetY + renderHeight * faceData.y}px`,
      width: `${renderWidth * faceData.width}px`,
      height: `${renderHeight * faceData.height}px`,
      transform: `translate(-50%, -50%) rotate(${-faceData.angle}deg)`,
      transition: 'all 0.05s linear'
    };
  }

  return (
    <div 
      className="relative w-full h-full bg-neutral-900 overflow-hidden" 
      ref={containerRef}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        autoPlay
        playsInline
        webkit-playsinline="true"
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

      {!isInitializing && cameraError && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#fdfcf7] px-6 text-center">
          <div className="max-w-sm border border-[#e5e2d9] bg-white/90 px-6 py-8 shadow-sm">
            <p className="text-[#8c2a2a] font-serif text-sm tracking-widest uppercase mb-4">Camera Unavailable</p>
            <p className="text-[#3d3d33] text-sm leading-6 font-sans">{cameraError}</p>
          </div>
        </div>
      )}

      {!isInitializing && !cameraError && (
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
      {faceData && overlayStyle && (
        <div 
          className="absolute z-10 pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
          style={overlayStyle}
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
               <ActiveMask className="w-full h-full opacity-95" preserveAspectRatio="xMidYMid meet" />
             </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
