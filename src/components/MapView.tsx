import React, { useState } from 'react';
import { MapPin, Navigation, Compass, Calendar, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { JourneyEntry } from '../types';

interface MapViewProps {
  journeys: JourneyEntry[];
  onSelectJourney: (journey: JourneyEntry) => void;
}

export const MapView: React.FC<MapViewProps> = ({ journeys, onSelectJourney }) => {
  const [activeJourney, setActiveJourney] = useState<JourneyEntry | null>(
    journeys.length > 0 ? journeys[0] : null
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-32 pt-6">
      <div className="flex flex-col gap-6">
        {/* Top Header */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-['Montserrat'] text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-white" />
            <span>Journey Route & Timeline</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#8e9192] font-['Inter'] mt-1">
            Visualized travel sequence across {new Set(journeys.map((j) => j.country)).size} countries
          </p>
        </div>

        {/* Interactive Stylized Dark World Map Container */}
        <div className="relative w-full rounded-[24px] bg-[#1c1b1b] border border-white/10 p-5 sm:p-7 overflow-hidden shadow-2xl">
          {/* Subtle Grid Pattern */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle, #ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Stylized Minimalist World Coordinate Plane */}
          <div className="relative min-h-[280px] sm:min-h-[340px] w-full flex items-center justify-center">
            {/* World Silhouette Vector */}
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full opacity-20 text-[#717171] fill-current"
            >
              {/* Simplified world continent paths */}
              <path d="M150,120 Q180,100 230,130 Q270,170 240,240 Q180,260 140,200 Z" />
              <path d="M250,270 Q300,280 320,340 Q300,420 250,440 Q220,380 230,300 Z" />
              <path d="M460,100 Q540,80 580,130 Q560,180 500,180 Q450,150 460,100 Z" />
              <path d="M480,200 Q560,200 580,280 Q560,380 500,380 Q460,300 480,200 Z" />
              <path d="M600,100 Q780,80 880,140 Q860,260 740,280 Q640,240 600,100 Z" />
              <path d="M760,320 Q840,320 860,380 Q820,440 760,420 Q740,360 760,320 Z" />
            </svg>

            {/* Travel Path Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {journeys.map((j, i) => {
                if (i === 0) return null;
                const prev = journeys[i - 1];
                const x1 = ((prev.coordinates.lng + 180) / 360) * 100;
                const y1 = ((90 - prev.coordinates.lat) / 180) * 100;
                const x2 = ((j.coordinates.lng + 180) / 360) * 100;
                const y2 = ((90 - j.coordinates.lat) / 180) * 100;

                return (
                  <line
                    key={`line-${i}`}
                    x1={`${x1}%`}
                    y1={`${y1}%`}
                    x2={`${x2}%`}
                    y2={`${y2}%`}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeOpacity="0.3"
                  />
                );
              })}
            </svg>

            {/* Interactive Pins on Map */}
            {journeys.map((j) => {
              const x = ((j.coordinates.lng + 180) / 360) * 100;
              const y = ((90 - j.coordinates.lat) / 180) * 100;
              const isSelected = activeJourney?.id === j.id;

              return (
                <div
                  key={j.id}
                  style={{
                    left: `clamp(6%, ${x}%, 94%)`,
                    top: `clamp(8%, ${y}%, 92%)`,
                  }}
                  onClick={() => setActiveJourney(j)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
                >
                  <div
                    className={`relative flex items-center justify-center transition-all ${
                      isSelected
                        ? 'scale-125'
                        : 'hover:scale-110 opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute w-8 h-8 rounded-full bg-white/20 animate-ping" />
                    )}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center border shadow-lg ${
                        isSelected
                          ? 'bg-white text-black border-white'
                          : 'bg-[#2a2a2a] text-white border-white/20'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Tooltip on Hover / Select */}
                  {isSelected && (
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-9 px-3 py-1.5 rounded-xl bg-[#2a2a2a] border border-white/20 text-white text-[11px] font-semibold whitespace-nowrap shadow-xl z-30 font-['Montserrat']">
                      {j.location}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Location Info Card */}
          {activeJourney && (
            <div className="mt-4 p-4 rounded-2xl bg-[#201f1f] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 w-full sm:w-auto">
                <img
                  src={activeJourney.imageUrl}
                  alt={activeJourney.title}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-sm font-bold font-['Montserrat'] text-white">
                    {activeJourney.location}
                  </h4>
                  <p className="text-xs text-[#8e9192] font-['Inter'] mt-0.5">
                    {activeJourney.date} • {activeJourney.country}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onSelectJourney(activeJourney)}
                className="w-full sm:w-auto px-4 py-2 rounded-full bg-white text-[#131313] hover:bg-[#e2e2e2] text-xs font-semibold font-['Montserrat'] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>View Narrative</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Chronological Timeline Stops */}
        <div className="p-5 sm:p-7 rounded-[24px] bg-[#1c1b1b] border border-white/10 shadow-xl">
          <h3 className="text-base font-bold font-['Montserrat'] text-white mb-6">
            Journey Stops (Chronological)
          </h3>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-[#2a2a2a]">
            {journeys.map((journey, idx) => (
              <div
                key={journey.id}
                onClick={() => onSelectJourney(journey)}
                className="relative group cursor-pointer flex items-start gap-4"
              >
                {/* Node Dot */}
                <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-[#1c1b1b] border-2 border-white/40 group-hover:border-white group-hover:bg-white transition-all flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white group-hover:bg-black" />
                </div>

                {/* Stop Card */}
                <div className="flex-1 p-3.5 rounded-xl bg-[#201f1f] group-hover:bg-[#2a2a2a] border border-white/5 group-hover:border-white/15 transition-all flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={journey.imageUrl}
                      alt={journey.location}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-lg object-cover border border-white/10"
                    />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold font-['Montserrat'] text-white group-hover:text-white">
                        {journey.location}
                      </h4>
                      <p className="text-[11px] text-[#8e9192] mt-0.5">
                        {journey.date} • {journey.category}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs text-[#8e9192] group-hover:text-white font-mono">
                    #{idx + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
