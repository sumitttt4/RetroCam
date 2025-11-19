
import React, { useEffect, useRef, useState } from 'react';
import { CameraMode, Filter } from '../types';
import { audioService } from '../services/audioService';
import { Zap, Timer, Layers, Repeat, FlipHorizontal, Power } from 'lucide-react';

interface CameraProps {
  mode: CameraMode;
  setMode: (mode: CameraMode) => void;
  currentFilter: Filter;
  setFilter: (filter: Filter) => void;
  onCapture: (imageData: string) => void;
  facingMode: 'user' | 'environment';
  toggleFacingMode: () => void;
}

export const Camera: React.FC<CameraProps> = ({
  mode,
  setMode,
  currentFilter,
  onCapture,
  facingMode,
  toggleFacingMode
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isFlashing, setIsFlashing] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  useEffect(() => {
    let stream: MediaStream;

    const startCamera = async () => {
      if (!isCameraActive) return;

      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode,
            width: { ideal: 1080 },
            height: { ideal: 1080 }
          },
          audio: false
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [facingMode, isCameraActive]);

  const handleShutter = async () => {
    if (!isCameraActive) {
        setIsCameraActive(true);
        return;
    }

    if (mode === CameraMode.TIMER) {
       let count = 3;
       setCountdown(count);
       const timer = setInterval(() => {
         count--;
         if (count > 0) {
            setCountdown(count);
         } else {
            clearInterval(timer);
            setCountdown(null);
            capture();
         }
       }, 1000);
    } else if (mode === CameraMode.BURST) {
        capture();
        setTimeout(capture, 800);
        setTimeout(capture, 1600);
    } else {
      capture();
    }
  };

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 200);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.filter = currentFilter.cssFilter;
    
    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    onCapture(dataUrl);
  };

  return (
    <div className="relative flex flex-col items-center">
      
      {isFlashing && <div className="fixed inset-0 bg-white z-[100] animate-flash pointer-events-none" />}

      {/* INSTAX MINI 12 STYLE BODY */}
      <div className="w-[300px] h-[340px] bg-camera-base rounded-[45px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] relative z-30 border-b-8 border-r-8 border-camera-shadow">
        
        {/* Highlight/Sheen on top left */}
        <div className="absolute top-4 left-8 w-32 h-20 bg-white opacity-20 blur-2xl rounded-full pointer-events-none" />

        {/* --- TOP LEFT CONTROLS --- */}
        <div className="absolute top-8 left-6 flex flex-col items-center gap-5">
           {/* Viewfinder Window */}
           <div className="w-10 h-10 bg-gray-900 rounded-md border-4 border-camera-base shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)] overflow-hidden">
              <div className="w-full h-full bg-gray-800 opacity-50 scale-50 translate-x-2 translate-y-2 rounded-full" />
           </div>

           {/* Shutter Button (Indented on grip) */}
           <button 
             onClick={handleShutter}
             className="w-16 h-16 rounded-full bg-camera-base border-2 border-white/40 shadow-[inset_0_4px_8px_rgba(0,0,0,0.1),0_2px_0_rgba(255,255,255,0.5)] active:shadow-[inset_0_6px_12px_rgba(0,0,0,0.15)] active:scale-95 transition-all flex items-center justify-center"
             title={!isCameraActive ? "Turn On" : "Take Photo"}
           >
             <div className={`w-12 h-12 rounded-full border border-camera-shadow/30 ${!isCameraActive ? 'bg-camera-base' : 'bg-camera-base'}`} />
           </button>
        </div>

        {/* --- TOP CENTER/RIGHT FEATURES --- */}
        <div className="absolute top-6 left-24 flex items-start gap-3">
           {/* Flash Unit */}
           <div className="w-12 h-20 bg-gradient-to-b from-white/90 to-white/30 rounded-xl border border-white/50 relative overflow-hidden shadow-sm backdrop-blur-sm">
              {/* Flash Texture Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:4px_4px]" />
              {/* Flash Bulb Center */}
              <div className="absolute inset-0 m-auto w-6 h-10 bg-white/80 blur-md rounded-full" />
           </div>

           {/* AE Light Sensors */}
           <div className="flex flex-col gap-3 mt-2">
              <div className="w-3 h-3 bg-black rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)]" />
              <div className="w-3 h-3 bg-black rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)]" />
           </div>
        </div>

        {/* Branding */}
        <div className="absolute top-10 right-6 select-none opacity-30">
           <div className="text-camera-dark font-sans font-bold text-sm tracking-tight text-right">instax</div>
           <div className="text-camera-dark font-sans font-bold text-3xl leading-none tracking-tight">12</div>
           <div className="text-camera-dark font-sans font-bold text-[10px] transform -rotate-90 origin-bottom-right translate-y-2 text-right w-full">mini</div>
        </div>

        {/* --- CENTER LENS ASSEMBLY --- */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-60 h-60 bg-camera-base rounded-full shadow-[-8px_8px_20px_rgba(0,0,0,0.1),inset_2px_2px_5px_rgba(255,255,255,0.8)] flex items-center justify-center">
            
            {/* Inner Text Ring */}
            <div className="w-52 h-52 bg-[#F9EAEE] rounded-full border border-camera-shadow/20 shadow-inner flex items-center justify-center relative">
               
               {/* Curved Text Simulation */}
               <div className="absolute inset-0 w-full h-full animate-[spin_60s_linear_infinite] opacity-20 pointer-events-none">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                     <path id="textPath" d="M 24,50 A 26,26 0 1,1 76,50" fill="transparent" />
                     <text className="text-[4.5px] font-sans font-bold tracking-widest uppercase fill-black">
                        <textPath href="#textPath" startOffset="50%" textAnchor="middle">Instax Lens 60mm Focus Range 0.3m~∞</textPath>
                     </text>
                  </svg>
               </div>

               {/* Selfie Mirror */}
               <div className="absolute top-12 left-8 w-5 h-3 bg-gradient-to-tr from-gray-300 to-white rounded-[1px] shadow-sm transform -rotate-12 border border-gray-300" />

               {/* Lens Glass / Video Feed */}
               <div className="w-32 h-32 bg-black rounded-full border-[10px] border-black overflow-hidden relative shadow-2xl ring-1 ring-white/10">
                  {!isCameraActive ? (
                    /* Lens Cap State */
                    <div className="w-full h-full bg-[#1a1a1a] flex flex-col items-center justify-center cursor-pointer group" onClick={() => setIsCameraActive(true)}>
                       <Power className="text-gray-600 group-hover:text-white transition-colors duration-500" size={32} />
                    </div>
                  ) : (
                    /* Live Video */
                    <>
                      <video 
                        ref={videoRef}
                        autoPlay 
                        playsInline 
                        muted
                        className={`w-full h-full object-cover ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
                        style={{ filter: currentFilter.cssFilter }}
                      />
                      {/* Mode Indicator Overlay */}
                      {mode !== CameraMode.SINGLE && (
                         <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 px-2 py-0.5 rounded-full">
                           {mode === CameraMode.BURST && <Layers size={12} className="text-white" />}
                           {mode === CameraMode.TIMER && <span className="text-[10px] text-white font-mono">{countdown || '3s'}</span>}
                         </div>
                      )}
                    </>
                  )}
               </div>
            </div>
        </div>

        {/* --- BOTTOM CONTROLS --- */}
        {/* Hidden in the design to match the clean aesthetic, but accessible via small integrated buttons or main UI interactions */}
        <div className="absolute -bottom-12 left-0 right-0 flex justify-center gap-4">
             <button 
               onClick={toggleFacingMode}
               className="p-3 rounded-full bg-white shadow-md text-camera-dark hover:scale-110 transition-transform"
               title="Flip Camera"
             >
               <FlipHorizontal size={20} />
             </button>
             <button 
               onClick={() => setMode(mode === CameraMode.SINGLE ? CameraMode.BURST : mode === CameraMode.BURST ? CameraMode.TIMER : CameraMode.SINGLE)}
               className="p-3 rounded-full bg-white shadow-md text-camera-dark hover:scale-110 transition-transform flex items-center gap-1"
               title="Change Mode"
             >
               {mode === CameraMode.SINGLE && <Zap size={20} />}
               {mode === CameraMode.BURST && <Layers size={20} />}
               {mode === CameraMode.TIMER && <Timer size={20} />}
             </button>
        </div>

      </div>
      
      {/* Hidden Canvas */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};
