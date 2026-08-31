import React from 'react';
import {
  User,
  MapPin,
  Camera,
  Heart,
  Globe,
  Award,
  Sparkles,
  Download,
  RotateCcw,
  Compass,
} from 'lucide-react';
import { JourneyEntry } from '../types';

interface ProfileViewProps {
  journeys: JourneyEntry[];
  onResetToDefaults: () => void;
  onSelectJourney: (journey: JourneyEntry) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  journeys,
  onResetToDefaults,
  onSelectJourney,
}) => {
  const uniqueCountries = Array.from(new Set(journeys.map((j) => j.country)));
  const totalFavorites = journeys.filter((j) => j.isFavorite).length;
  const totalLikes = journeys.reduce((acc, curr) => acc + curr.likesCount, 0);

  const handleExportData = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(journeys, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `vivid-journeys-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 pb-32 pt-6">
      <div className="flex flex-col gap-6">
        {/* Profile Card Header */}
        <div className="p-6 sm:p-8 rounded-[24px] bg-[#1c1b1b] border border-white/10 shadow-2xl flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          {/* Avatar with subtle glow */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#2a2a2a] border-2 border-white/20 p-1 flex items-center justify-center shrink-0">
            <div className="w-full h-full rounded-full bg-[#353534] flex items-center justify-center overflow-hidden">
              <Compass className="w-10 h-10 text-white" />
            </div>
            <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-white text-[#131313] flex items-center justify-center text-xs font-bold shadow-md">
              ✓
            </span>
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-['Montserrat'] text-white">
                  Nomadic Visionary
                </h2>
                <p className="text-xs text-[#8e9192] font-['Inter'] mt-0.5">
                  Visual Chronicle & Architectural Journal
                </p>
              </div>

              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={handleExportData}
                  className="px-3.5 py-1.5 rounded-full bg-[#2a2a2a] hover:bg-[#353534] text-xs font-semibold text-[#c4c7c8] hover:text-white border border-white/10 flex items-center gap-1.5 transition-colors"
                  title="Export Journey JSON"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export</span>
                </button>

                <button
                  onClick={onResetToDefaults}
                  className="px-3 py-1.5 rounded-full bg-[#2a2a2a] hover:bg-red-950/40 text-xs font-medium text-[#8e9192] hover:text-red-300 border border-white/10 flex items-center gap-1 transition-colors"
                  title="Reset demo data"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <p className="text-sm text-[#e5e2e1] font-['Inter'] leading-relaxed pt-1">
              Documenting cinematic light, urban silhouettes, solitary coastlines, and ancient architectures across the globe.
            </p>
          </div>
        </div>

        {/* High-Level Metric Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-[20px] bg-[#1c1b1b] border border-white/10 flex flex-col">
            <span className="text-xs font-medium text-[#8e9192] flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-white" /> Countries
            </span>
            <span className="text-2xl font-bold font-['Montserrat'] text-white mt-2">
              {uniqueCountries.length}
            </span>
          </div>

          <div className="p-4 rounded-[20px] bg-[#1c1b1b] border border-white/10 flex flex-col">
            <span className="text-xs font-medium text-[#8e9192] flex items-center gap-1">
              <Camera className="w-3.5 h-3.5 text-white" /> Memories
            </span>
            <span className="text-2xl font-bold font-['Montserrat'] text-white mt-2">
              {journeys.length}
            </span>
          </div>

          <div className="p-4 rounded-[20px] bg-[#1c1b1b] border border-white/10 flex flex-col">
            <span className="text-xs font-medium text-[#8e9192] flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-red-400" /> Favorites
            </span>
            <span className="text-2xl font-bold font-['Montserrat'] text-white mt-2">
              {totalFavorites}
            </span>
          </div>

          <div className="p-4 rounded-[20px] bg-[#1c1b1b] border border-white/10 flex flex-col">
            <span className="text-xs font-medium text-[#8e9192] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Impressions
            </span>
            <span className="text-2xl font-bold font-['Montserrat'] text-white mt-2">
              {totalLikes}
            </span>
          </div>
        </div>

        {/* Passport Stamp / Countries Visited */}
        <div className="p-5 sm:p-7 rounded-[24px] bg-[#1c1b1b] border border-white/10 shadow-xl">
          <h3 className="text-sm uppercase tracking-widest font-semibold text-[#8e9192] mb-4">
            Passport Stamps & Regions
          </h3>
          <div className="flex flex-wrap gap-2">
            {uniqueCountries.map((country, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full bg-[#201f1f] text-xs font-semibold text-white border border-white/10 flex items-center gap-1.5"
              >
                <MapPin className="w-3 h-3 text-[#8e9192]" />
                {country}
              </span>
            ))}
          </div>
        </div>

        {/* Photography Gear Bag */}
        <div className="p-5 sm:p-7 rounded-[24px] bg-[#1c1b1b] border border-white/10 shadow-xl">
          <h3 className="text-sm uppercase tracking-widest font-semibold text-[#8e9192] mb-4 flex items-center gap-2">
            <Camera className="w-4 h-4 text-white" />
            Field Equipment & Optics
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#201f1f] border border-white/5 flex items-center justify-between">
              <span className="text-[#8e9192]">Primary Camera</span>
              <span className="font-semibold text-white font-mono">Sony A7 IV / Leica Q2</span>
            </div>
            <div className="p-3 rounded-xl bg-[#201f1f] border border-white/5 flex items-center justify-between">
              <span className="text-[#8e9192]">Prime Glass</span>
              <span className="font-semibold text-white font-mono">35mm f/1.4 GM • 50mm f/1.2</span>
            </div>
            <div className="p-3 rounded-xl bg-[#201f1f] border border-white/5 flex items-center justify-between">
              <span className="text-[#8e9192]">Telephoto / Landscape</span>
              <span className="font-semibold text-white font-mono">70-200mm f/2.8 GM</span>
            </div>
            <div className="p-3 rounded-xl bg-[#201f1f] border border-white/5 flex items-center justify-between">
              <span className="text-[#8e9192]">Color Grade</span>
              <span className="font-semibold text-white font-mono">Cinematic Moody Obsidian</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
