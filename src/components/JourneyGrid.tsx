import React from 'react';
import { Plus, Image as ImageIcon, Sparkles, FilterX } from 'lucide-react';
import { JourneyEntry } from '../types';
import { JourneyCard } from './JourneyCard';

interface JourneyGridProps {
  journeys: JourneyEntry[];
  onSelectJourney: (journey: JourneyEntry) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onOpenAdd: () => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export const JourneyGrid: React.FC<JourneyGridProps> = ({
  journeys,
  onSelectJourney,
  onToggleFavorite,
  onOpenAdd,
  onResetFilters,
  hasActiveFilters,
}) => {
  if (journeys.length === 0) {
    return (
      <div className="py-20 px-4 text-center max-w-md mx-auto flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-[#1c1b1b] border border-white/10 flex items-center justify-center mb-4 text-[#8e9192]">
          <ImageIcon className="w-8 h-8 opacity-60" />
        </div>
        <h3 className="text-lg font-bold font-['Montserrat'] text-white mb-1">
          No Memories Found
        </h3>
        <p className="text-sm text-[#8e9192] font-['Inter'] mb-6">
          {hasActiveFilters
            ? 'No visual stories match your current search or category filter.'
            : 'Start chronicling your journeys by capturing your first memory or linking an image.'}
        </p>

        {hasActiveFilters ? (
          <button
            onClick={onResetFilters}
            className="px-4 py-2 rounded-full bg-[#2a2a2a] text-white hover:bg-[#353534] text-xs font-semibold flex items-center gap-2 border border-white/10 transition-colors"
          >
            <FilterX className="w-3.5 h-3.5" />
            Reset All Filters
          </button>
        ) : (
          <button
            onClick={onOpenAdd}
            className="px-5 py-2.5 rounded-full bg-white text-[#131313] hover:bg-[#e2e2e2] text-xs sm:text-sm font-semibold font-['Montserrat'] flex items-center gap-2 transition-all shadow-lg active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add First Journey
          </button>
        )}
      </div>
    );
  }

  // Divide journeys into 2 columns for a natural staggered masonry layout matching the screenshot
  const col1: JourneyEntry[] = [];
  const col2: JourneyEntry[] = [];
  journeys.forEach((journey, index) => {
    if (index % 2 === 0) {
      col1.push(journey);
    } else {
      col2.push(journey);
    }
  });

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 md:px-8 pb-32 pt-4">
      {/* 2-column Staggered Grid matching the mobile & tablet screenshot */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5">
        {/* Left Column */}
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
          {col1.map((journey) => (
            <JourneyCard
              key={journey.id}
              journey={journey}
              onSelect={onSelectJourney}
              onToggleFavorite={onToggleFavorite}
            />
          ))}

          {/* Create Card Shortcut at the bottom of col1 if even */}
          <div
            onClick={onOpenAdd}
            className="rounded-[24px] bg-[#1c1b1b]/50 hover:bg-[#1c1b1b] border border-dashed border-white/15 hover:border-white/30 p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all aspect-[4/3] group"
          >
            <div className="w-10 h-10 rounded-full bg-[#2a2a2a] group-hover:bg-white group-hover:text-black text-white flex items-center justify-center mb-3 transition-colors">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold font-['Montserrat'] text-[#e5e2e1]">
              Add New Memory
            </span>
            <span className="text-[11px] text-[#8e9192] mt-0.5">
              Hotlink URL or upload
            </span>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
          {col2.map((journey) => (
            <JourneyCard
              key={journey.id}
              journey={journey}
              onSelect={onSelectJourney}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
