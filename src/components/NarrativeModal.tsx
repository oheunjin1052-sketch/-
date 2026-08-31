import React, { useState } from 'react';
import {
  X,
  Heart,
  Calendar,
  MapPin,
  Camera,
  Share2,
  Trash2,
  ExternalLink,
  Check,
  Tag,
  Compass,
  Sparkles,
} from 'lucide-react';
import { JourneyEntry } from '../types';

interface NarrativeModalProps {
  journey: JourneyEntry | null;
  onClose: () => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onDeleteJourney: (id: string) => void;
}

export const NarrativeModal: React.FC<NarrativeModalProps> = ({
  journey,
  onClose,
  onToggleFavorite,
  onDeleteJourney,
}) => {
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!journey) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(journey.imageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = () => {
    if (confirmDelete) {
      onDeleteJourney(journey.id);
      onClose();
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Container with Level 1 Card styling and 24px corner radius */}
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#1c1b1b] rounded-[24px] border border-white/15 shadow-2xl overflow-hidden flex flex-col md:flex-row text-[#e5e2e1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Top-Right Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-black/80 transition-all hover:scale-105 active:scale-95"
          title="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Visual Photo Pane (Left / Top) */}
        <div className="relative w-full md:w-1/2 bg-black min-h-[300px] md:min-h-[540px] flex items-center justify-center overflow-hidden">
          <img
            src={journey.imageUrl}
            alt={journey.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover max-h-[400px] md:max-h-full"
          />

          {/* Bottom Gradient Fade on the Photo */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none md:hidden" />

          {/* Category Chip floating on Photo */}
          <div className="absolute top-4 left-4 z-10">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/15 tracking-wide">
              {journey.category}
            </span>
          </div>
        </div>

        {/* Narrative & Details Pane (Right / Bottom) */}
        <div className="w-full md:w-1/2 flex flex-col overflow-y-auto p-5 sm:p-7 max-h-[50vh] md:max-h-[540px] divide-y divide-white/5">
          {/* Header Metadata */}
          <div className="pb-5">
            <div className="flex items-center gap-2 text-xs text-[#8e9192] mb-1 font-['Inter']">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {journey.date}
              </span>
              <span>•</span>
              <span>{journey.country}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold font-['Montserrat'] tracking-tight text-white mb-2">
              {journey.location}
            </h2>

            {journey.title && (
              <p className="text-sm font-medium text-[#c4c7c8] font-['Montserrat'] mb-3">
                "{journey.title}"
              </p>
            )}

            {/* Quick Actions (Favorite, Copy Image URL, Delete) */}
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={(e) => onToggleFavorite(journey.id, e)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                  journey.isFavorite
                    ? 'bg-red-500/20 text-red-300 border-red-500/40'
                    : 'bg-[#2a2a2a] text-[#c4c7c8] hover:text-white border-white/10'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    journey.isFavorite ? 'fill-red-400 text-red-400' : ''
                  }`}
                />
                <span>{journey.likesCount} {journey.isFavorite ? 'Favorited' : 'Likes'}</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="px-3 py-1.5 rounded-full bg-[#2a2a2a] hover:bg-[#353534] text-xs text-[#c4c7c8] hover:text-white border border-white/10 flex items-center gap-1.5 transition-all"
                title="Copy Image URL"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Hotlink Copied!' : 'Hotlink'}</span>
              </button>

              <button
                onClick={handleDelete}
                className={`ml-auto p-1.5 rounded-full text-xs transition-all ${
                  confirmDelete
                    ? 'bg-red-600 text-white px-3 font-semibold'
                    : 'text-[#8e9192] hover:text-red-400 hover:bg-[#2a2a2a]'
                }`}
                title="Delete memory"
              >
                {confirmDelete ? 'Confirm Delete?' : <Trash2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Narrative Story / Journal Reflection */}
          <div className="py-5">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-2 font-['Inter']">
              Memory Narrative
            </h4>
            <p className="text-sm sm:text-base leading-relaxed text-[#e5e2e1] font-['Inter'] font-light whitespace-pre-line">
              {journey.story || journey.caption || 'No detailed story logged for this journey.'}
            </p>
          </div>

          {/* Tags Section */}
          {journey.tags && journey.tags.length > 0 && (
            <div className="py-4">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-2.5 font-['Inter'] flex items-center gap-1.5">
                <Tag className="w-3 h-3" />
                Tags
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {journey.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-full bg-[#2a2a2a] text-[#c4c7c8] border border-white/5 font-mono"
                  >
                    {tag.startsWith('#') ? tag : `#${tag}`}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Camera EXIF & Coordinates */}
          <div className="pt-4 flex flex-col gap-3">
            {journey.cameraInfo && (
              <div className="p-3.5 rounded-xl bg-[#201f1f] border border-white/5 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#c4c7c8]">
                  <Camera className="w-3.5 h-3.5 text-white" />
                  <span>{journey.cameraInfo.camera} • {journey.cameraInfo.lens}</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#8e9192] font-mono">
                  <span>ISO {journey.cameraInfo.iso}</span>
                  <span>{journey.cameraInfo.aperture}</span>
                  <span>{journey.cameraInfo.shutter}</span>
                </div>
              </div>
            )}

            {/* Coordinates / Map Pin preview */}
            <div className="flex items-center justify-between text-xs text-[#8e9192] px-1">
              <span className="flex items-center gap-1">
                <Compass className="w-3.5 h-3.5" />
                Lat: {journey.coordinates.lat.toFixed(4)}, Lng: {journey.coordinates.lng.toFixed(4)}
              </span>
              <a
                href={journey.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white flex items-center gap-1 text-[11px] underline underline-offset-2"
              >
                Full Resolution <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
