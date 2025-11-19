
import React, { useState, useEffect, useRef } from 'react';
import { PhotoData } from '../types';
import { generateCaption } from '../services/geminiService';
import { Trash2, Sparkles, Save } from 'lucide-react';
import { Button } from './ui/Button';

interface PhotoProps {
  photo: PhotoData;
  onUpdate: (id: string, updates: Partial<PhotoData>) => void;
  onDelete: (id: string) => void;
  className?: string;
}

export const Photo: React.FC<PhotoProps> = ({ photo, onUpdate, onDelete, className }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localCaption, setLocalCaption] = useState(photo.caption);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const captionInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Auto-develop effect
    if (!photo.developed) {
      const timer = setTimeout(() => {
        onUpdate(photo.id, { developed: true });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [photo.developed, photo.id, onUpdate]);

  const handleAiCaption = async () => {
    setIsLoadingAI(true);
    const newCaption = await generateCaption(photo.dataUrl);
    onUpdate(photo.id, { caption: newCaption });
    setLocalCaption(newCaption);
    setIsLoadingAI(false);
    setTimeout(() => captionInputRef.current?.focus(), 100);
  };

  const enableWriting = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
    setTimeout(() => {
        captionInputRef.current?.focus();
        captionInputRef.current?.select();
    }, 100);
  };

  const handleSave = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    onUpdate(photo.id, { caption: localCaption });
    setIsEditing(false);
  }

  return (
    <div 
      className={`absolute transition-all duration-500 group select-none`}
      style={{
        top: `${photo.y}%`,
        left: `${photo.x}%`,
        transform: `translate(-50%, -50%) rotate(${photo.rotation}deg) scale(${isEditing ? 1.1 : 1})`,
        zIndex: isEditing ? 50 : 10,
        width: '260px',
      }}
    >
      {/* Inner Card */}
      <div className={`bg-white p-3 pb-10 shadow-xl rounded-sm relative transition-shadow hover:shadow-2xl ${!photo.developed ? 'animate-eject' : ''}`}>
        
        {/* Image Area */}
        <div className="bg-black aspect-[4/5] w-full overflow-hidden relative">
          <img 
            src={photo.dataUrl} 
            alt="Memory" 
            className={`w-full h-full object-cover transition-all duration-[3000ms] ${photo.developed ? 'opacity-100' : 'opacity-0 blur-sm'}`}
            style={{ filter: photo.developed ? 'none' : 'grayscale(100%) brightness(0)' }}
            draggable={false}
          />
        </div>

        {/* Caption Area */}
        <div className="mt-4 text-center min-h-[3rem] relative group/caption flex flex-col justify-center">
          {isEditing ? (
            <div className="relative w-full flex items-center">
              <input 
                ref={captionInputRef}
                type="text"
                value={localCaption}
                onChange={(e) => setLocalCaption(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSave();
                }}
                className="font-marker text-lg text-gray-800 text-center w-full bg-transparent outline-none border-b-2 border-camera-shadow pr-8 pb-1"
                placeholder="Write..."
                autoFocus
              />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleAiCaption();
                }}
                disabled={isLoadingAI}
                className="absolute right-0 top-0 bottom-1 text-camera-shadow hover:text-camera-accent hover:scale-110 transition-all flex items-center justify-center w-8 z-20"
                title="Generate AI Caption"
              >
                <Sparkles size={18} className={isLoadingAI ? 'animate-spin' : ''} fill={isLoadingAI ? "currentColor" : "none"} strokeWidth={2} />
              </button>
            </div>
          ) : (
            <div 
              className="cursor-text hover:bg-gray-50 rounded px-2 py-1 transition-colors -mx-2 border border-transparent hover:border-gray-200 hover:border-dashed relative group/edit"
              onClick={(e) => enableWriting(e)}
              title="Click to edit caption"
            >
              <p className={`font-marker text-lg break-words leading-tight ${!photo.caption ? 'text-gray-400 opacity-70' : 'text-gray-800'}`}>
                {photo.caption || "Click to write..."}
              </p>
              {/* Pencil hint on hover */}
              <span className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover/edit:opacity-40 text-gray-400 pointer-events-none">
                 ✎
              </span>
            </div>
          )}
          <p className="font-hand text-gray-400 text-sm mt-1 select-none">
            {new Date(photo.timestamp).toLocaleDateString()}
          </p>
        </div>

        {/* Edit Controls */}
        {isEditing && (
          <div className="absolute -right-14 top-0 flex flex-col gap-3 animate-in fade-in slide-in-from-left-2 z-50">
             <Button size="sm" variant="secondary" onClick={handleSave} title="Save">
               <Save size={18} />
             </Button>
             <Button size="sm" variant="danger" onClick={(e) => { e.stopPropagation(); onDelete(photo.id); }} title="Delete">
               <Trash2 size={18} />
             </Button>
          </div>
        )}

      </div>
    </div>
  );
};
