import React from 'react';
import { Search, SlidersHorizontal, Heart, Plus, Sparkles } from 'lucide-react';
import { JourneyEntry } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: JourneyEntry['category']) => void;
  onlyFavorites: boolean;
  setOnlyFavorites: (fav: boolean) => void;
  onOpenAdd: () => void;
  totalJourneys: number;
}

const CATEGORIES: JourneyEntry['category'][] = ['All', 'City', 'Nature', 'Coast', 'Architecture', 'Culture'];

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onlyFavorites,
  setOnlyFavorites,
  onOpenAdd,
  totalJourneys,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#131313]/90 backdrop-blur-md pt-4 pb-3 px-4 sm:px-6 md:px-8 border-b border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        {/* Top Brand Bar */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold font-['Montserrat'] tracking-tight text-white flex items-center gap-2">
              <span>Vivid Journeys</span>
              <span className="text-[10px] uppercase font-semibold tracking-widest px-2 py-0.5 rounded-full bg-[#2a2a2a] text-[#c4c7c8] border border-white/10">
                {totalJourneys} Memories
              </span>
            </h1>
            <p className="text-xs text-[#8e9192] font-['Inter'] mt-0.5 hidden sm:block">
              Visual narratives and cinematic travel photography
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="favorite-filter-btn"
              onClick={() => setOnlyFavorites(!onlyFavorites)}
              className={`p-2.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                onlyFavorites
                  ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                  : 'bg-[#1c1b1b] text-[#c4c7c8] hover:text-white border border-white/10'
              }`}
              title="Filter Favorites"
            >
              <Heart className={`w-4 h-4 ${onlyFavorites ? 'fill-red-400 text-red-400' : ''}`} />
              <span className="hidden sm:inline text-xs">{onlyFavorites ? 'Favorites' : 'Liked'}</span>
            </button>

            <button
              id="header-add-memory-btn"
              onClick={onOpenAdd}
              className="bg-white text-[#131313] hover:bg-[#e2e2e2] px-3.5 py-2 rounded-full font-semibold text-xs sm:text-sm font-['Montserrat'] transition-all flex items-center gap-1.5 shadow-lg shadow-black/40 cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Add Memory</span>
            </button>
          </div>
        </div>

        {/* Search & Category Filter Pills */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8e9192]" />
            <input
              id="journey-search-input"
              type="text"
              placeholder="Search location, country, tags, or story..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1c1b1b] text-sm text-[#e5e2e1] placeholder-[#717171] pl-10 pr-4 py-2 rounded-xl border border-white/10 focus:outline-none focus:border-white/30 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8e9192] hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Horizontal Scroll Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  id={`cat-filter-${cat.toLowerCase()}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#131313] font-semibold'
                      : 'bg-[#1c1b1b] text-[#c4c7c8] hover:text-white border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
