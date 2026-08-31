import React, { useState } from 'react';
import { Heart, MapPin, Calendar, Sparkles } from 'lucide-react';
import { JourneyEntry } from '../types';

interface JourneyCardProps {
  journey: JourneyEntry;
  onSelect: (journey: JourneyEntry) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
}

export const JourneyCard: React.FC<JourneyCardProps> = ({
  journey,
  onSelect,
  onToggleFavorite,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Aspect ratio styling
  const getAspectClass = (aspect?: JourneyEntry['aspectRatio']) => {
    switch (aspect) {
      case 'tall':
        return 'aspect-[3/4] min-h-[260px] sm:min-h-[320px]';
      case 'wide':
        return 'aspect-[4/3] min-h-[190px] sm:min-h-[220px]';
      case 'square':
        return 'aspect-square min-h-[220px] sm:min-h-[260px]';
      default:
        return 'aspect-[4/5] min-h-[240px] sm:min-h-[280px]';
    }
  };

  return (
    <div
      id={`journey-card-${journey.id}`}
      onClick={() => onSelect(journey)}
      className={`group relative overflow-hidden rounded-[24px] bg-[#1c1b1b] border border-white/10 shadow-lg shadow-black/40 cursor-pointer transition-all duration-300 hover:scale-[1.015] hover:border-white/25 active:scale-[0.99] flex flex-col justify-end ${getAspectClass(
        journey.aspectRatio
      )}`}
    >
      {/* Background Image with Fallback */}
      {!imageError ? (
        <img
          src={journey.imageUrl}
          alt={journey.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="absolute inset-0 bg-[#201f1f] flex flex-col items-center justify-center p-4 text-center">
          <MapPin className="w-8 h-8 text-[#8e9192] mb-2" />
          <span className="text-xs text-[#8e9192]">Photo Preview Unavailable</span>
        </div>
      )}

      {/* Loading Skeleton */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1c1b1b] to-[#2a2a2a] animate-pulse" />
      )}

      {/* Top Floating Badges (Category & Favorite) */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 opacity-90 transition-opacity">
        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-[#e5e2e1] border border-white/10 tracking-wide">
          {journey.category}
        </span>

        <button
          id={`fav-btn-${journey.id}`}
          onClick={(e) => onToggleFavorite(journey.id, e)}
          className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-transform hover:scale-110 active:scale-95"
          title={journey.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              journey.isFavorite ? 'fill-red-500 text-red-500' : 'text-white/80'
            }`}
          />
        </button>
      </div>

      {/* Cinematic Dark Gradient Overlay at Bottom for Legible Typography */}
      <div className="absolute inset-x-0 bottom-0 pt-16 pb-4 px-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent z-10 flex flex-col justify-end transition-all">
        <h3 className="text-sm sm:text-base font-bold font-['Montserrat'] tracking-tight text-white line-clamp-1 drop-shadow-md">
          {journey.location}
        </h3>
        
        <div className="flex items-center justify-between text-xs text-[#c4c7c8] font-['Inter'] mt-1">
          <span className="flex items-center gap-1 opacity-90">
            <Calendar className="w-3 h-3 text-[#8e9192]" />
            {journey.date}
          </span>
          
          {journey.tags && journey.tags.length > 0 && (
            <span className="text-[11px] text-[#8e9192] truncate max-w-[45%] hidden xs:inline">
              {journey.tags[0]}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
