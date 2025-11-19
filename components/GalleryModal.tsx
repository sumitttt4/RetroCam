
import React from 'react';
import { PhotoData } from '../types';
import { STICKERS } from '../constants';
import { X, Trash2, Download, Image as ImageIcon } from 'lucide-react';
import { Button } from './ui/Button';

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  photos: PhotoData[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ isOpen, onClose, photos, onDelete, onClearAll }) => {
  if (!isOpen) return null;

  const handleDownload = (photo: PhotoData) => {
    const link = document.createElement('a');
    link.href = photo.dataUrl;
    link.download = `retrocam-${photo.timestamp}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-camera-body/95 backdrop-blur-md flex flex-col animate-in fade-in duration-300">
      {/* Header */}
      <div className="p-6 flex justify-between items-center border-b border-stone-200/50 bg-white/40">
        <div className="flex items-center gap-3">
          <div className="bg-camera-accent p-2 rounded-full text-white">
            <ImageIcon size={24} />
          </div>
          <h2 className="text-3xl font-hand font-bold text-camera-dark">My Photo Album</h2>
        </div>
        <button 
          onClick={onClose} 
          className="p-2 hover:bg-black/5 rounded-full transition-colors text-camera-dark"
          aria-label="Close Gallery"
        >
          <X size={32} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
        {photos.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
            <div className="w-24 h-24 bg-stone-200 rounded-full flex items-center justify-center mb-4">
                <ImageIcon size={48} className="text-stone-400" />
            </div>
            <p className="font-hand text-4xl mb-4 text-stone-600">No memories yet...</p>
            <p className="font-sans text-lg text-stone-500 max-w-md">
              Your album is empty. Return to the camera to start capturing moments!
            </p>
            <Button onClick={onClose} className="mt-8" variant="primary">
              Go to Camera
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 pb-20">
            {photos.slice().reverse().map((photo) => (
              <div key={photo.id} className="group relative flex flex-col">
                {/* Polaroid Card */}
                <div className="bg-white p-3 pb-8 shadow-md transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-xl group-hover:rotate-1 rounded-sm">
                  {/* Image Area */}
                  <div className="aspect-[4/5] bg-black overflow-hidden relative mb-3 ring-1 ring-black/5">
                    <img src={photo.dataUrl} alt={photo.caption} className="w-full h-full object-cover" />
                    
                    {/* Stickers Layer (Read-only) */}
                    {photo.stickers.map(s => {
                      const stickerDef = STICKERS.find(def => def.id === s.stickerId);
                      if (!stickerDef) return null;
                      return (
                        <div 
                          key={s.id}
                          className="absolute text-2xl pointer-events-none drop-shadow-md font-marker text-white"
                          style={{
                            top: `${s.y}%`,
                            left: `${s.x}%`,
                            transform: `translate(-50%, -50%) rotate(${s.rotation}deg) scale(${s.scale * 0.8})`, // Slightly smaller in gallery
                            textShadow: '1px 1px 0px rgba(0,0,0,0.5)'
                          }}
                        >
                          {stickerDef.url.startsWith('http') ? <img src={stickerDef.url} alt="" /> : stickerDef.url}
                        </div>
                      );
                    })}
                  </div>

                  {/* Caption */}
                  <p className="font-marker text-center text-stone-800 text-sm truncate px-1 opacity-80 group-hover:opacity-100 transition-opacity">
                    {photo.caption || "Untitled"}
                  </p>
                  <p className="font-hand text-center text-xs text-stone-400 mt-1">
                    {new Date(photo.timestamp).toLocaleDateString()}
                  </p>
                </div>

                {/* Hover Actions Overlay */}
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 translate-y-2 group-hover:translate-y-0">
                  <button 
                    onClick={() => handleDownload(photo)} 
                    className="bg-white text-stone-800 p-2 rounded-full shadow-lg hover:bg-stone-100 hover:text-camera-accent transition-colors"
                    title="Download Photo"
                  >
                    <Download size={16} />
                  </button>
                  <button 
                    onClick={() => onDelete(photo.id)} 
                    className="bg-white text-stone-800 p-2 rounded-full shadow-lg hover:bg-red-50 hover:text-red-500 transition-colors"
                    title="Delete Photo"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-stone-200 bg-white/60 flex justify-between items-center backdrop-blur-sm">
        <div className="flex flex-col">
            <span className="font-hand text-2xl text-camera-dark font-bold">{photos.length} Memories</span>
            <span className="text-xs text-stone-500 uppercase tracking-wider">Saved locally</span>
        </div>
        
        {photos.length > 0 && (
          <Button variant="danger" size="sm" onClick={onClearAll}>
            Burn All Memories
          </Button>
        )}
      </div>
    </div>
  );
};
