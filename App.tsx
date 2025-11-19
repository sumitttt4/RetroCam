
import React, { useState, useEffect } from 'react';
import { Camera } from './components/Camera';
import { Photo } from './components/Photo';
import { StatsModal } from './components/StatsModal';
import { GalleryModal } from './components/GalleryModal';
import { PhotoData, CameraMode, Filter } from './types';
import { FILTERS, COOL_CAPTIONS } from './constants';
import { Image as ImageIcon, PieChart, Settings } from 'lucide-react';
import { Button } from './components/ui/Button';

const App: React.FC = () => {
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [mode, setMode] = useState<CameraMode>(CameraMode.SINGLE);
  const [currentFilterIndex, setCurrentFilterIndex] = useState(0);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  
  // Load photos from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('retroCamPhotos');
    if (saved) {
      try {
        setPhotos(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load photos", e);
      }
    }
  }, []);

  // Save photos to local storage on change
  useEffect(() => {
    localStorage.setItem('retroCamPhotos', JSON.stringify(photos));
  }, [photos]);

  const handleCapture = (imageData: string) => {
    // Pick a random caption to start
    const randomCaption = COOL_CAPTIONS[Math.floor(Math.random() * COOL_CAPTIONS.length)];

    const newPhoto: PhotoData = {
      id: Date.now().toString() + Math.random(),
      dataUrl: imageData,
      timestamp: Date.now(),
      caption: randomCaption,
      filterId: FILTERS[currentFilterIndex].id,
      rotation: Math.random() * 20 - 10, // Random tilt
      x: 50 + (Math.random() * 30 - 15), // Center X +/- 15%
      y: 30 + (Math.random() * 20 - 10), // Top Y (20% to 40%) - VISIBLE AREA above camera
      developed: false,
      stickers: []
    };

    // Add photo to state
    setPhotos(prev => [...prev, newPhoto]);
  };

  const updatePhoto = (id: string, updates: Partial<PhotoData>) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deletePhoto = (id: string) => {
    if (window.confirm("Are you sure you want to delete this memory?")) {
        setPhotos(prev => prev.filter(p => p.id !== id));
    }
  };

  const clearAllPhotos = () => {
    if (window.confirm("Are you sure you want to delete ALL memories? This cannot be undone.")) {
        setPhotos([]);
    }
  };

  const cycleFilter = () => {
    setCurrentFilterIndex((prev) => (prev + 1) % FILTERS.length);
  };

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col justify-between py-6 relative">
      
      {/* Header / Controls */}
      <div className="absolute top-0 left-0 right-0 z-40 p-4 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="font-marker text-3xl text-camera-dark drop-shadow-sm transform -rotate-2 select-none">
            Retro<span className="text-camera-accent">Cam</span>
          </h1>
        </div>
        
        <div className="flex gap-2 pointer-events-auto">
           <Button variant="secondary" size="sm" onClick={cycleFilter}>
             Filter: {FILTERS[currentFilterIndex].name}
           </Button>
           <Button variant="secondary" size="sm" onClick={() => setIsStatsOpen(true)} title="Stats">
             <PieChart size={18} />
           </Button>
           <Button variant="primary" size="sm" onClick={() => setIsGalleryOpen(true)} title="My Album">
             <ImageIcon size={18} className="mr-1" /> Album
           </Button>
        </div>
      </div>

      {/* Scatter Area for Photos - Z-Index 20 ensures they are reasonably high but behind explicit modals */}
      <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
        {photos.map((photo) => (
          <div key={photo.id} className="pointer-events-auto">
             <Photo 
               photo={photo} 
               onUpdate={updatePhoto}
               onDelete={deletePhoto}
             />
          </div>
        ))}
      </div>

      {/* Spacer to push camera to bottom */}
      <div className="flex-grow" />

      {/* Camera UI - Z-Index 30 to sit above dropped photos if they overlap at bottom */}
      <div className="z-30 w-full flex justify-center pb-safe">
         <Camera 
           mode={mode}
           setMode={setMode}
           currentFilter={FILTERS[currentFilterIndex]}
           setFilter={(f) => { /* handled by cycle */ }}
           onCapture={handleCapture}
           facingMode={facingMode}
           toggleFacingMode={() => setFacingMode(prev => prev === 'user' ? 'environment' : 'user')}
         />
      </div>

      {/* Modals */}
      <StatsModal 
        isOpen={isStatsOpen} 
        onClose={() => setIsStatsOpen(false)} 
        photos={photos} 
      />
      
      <GalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        photos={photos}
        onDelete={deletePhoto}
        onClearAll={clearAllPhotos}
      />
    </div>
  );
};

export default App;
