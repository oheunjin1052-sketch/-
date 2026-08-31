import React from 'react';
import { LayoutGrid, Camera, Compass, User, Plus } from 'lucide-react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onOpenAddModal: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  onOpenAddModal,
}) => {
  return (
    <div className="fixed bottom-6 inset-x-0 z-40 flex items-center justify-center px-4 pointer-events-none">
      {/* Floating Frosted Pill Nav Bar matching screenshot */}
      <nav
        id="bottom-navigation-bar"
        className="pointer-events-auto flex items-center justify-between gap-1 sm:gap-2 px-3 py-2 rounded-full bg-[#1c1b1b]/85 backdrop-blur-2xl border border-white/15 shadow-2xl shadow-black/80 max-w-xs sm:max-w-sm w-full"
      >
        {/* Gallery / Grid Tab */}
        <button
          id="nav-tab-gallery"
          onClick={() => onTabChange('gallery')}
          className={`relative p-3 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeTab === 'gallery'
              ? 'text-white'
              : 'text-[#8e9192] hover:text-white'
          }`}
          title="Gallery View"
        >
          {activeTab === 'gallery' && (
            <span className="absolute inset-0 rounded-full bg-white/15 backdrop-blur-sm -z-0 scale-95 animate-in zoom-in-95 duration-200" />
          )}
          <LayoutGrid className="w-5 h-5 relative z-10" />
        </button>

        {/* Camera / Create Memory Button */}
        <button
          id="nav-tab-camera"
          onClick={onOpenAddModal}
          className="relative p-3 rounded-full flex items-center justify-center text-white hover:text-white transition-all cursor-pointer group"
          title="Snap / Add Memory (Hotlink or Upload)"
        >
          <div className="w-10 h-10 -my-2 rounded-full bg-white text-[#131313] flex items-center justify-center shadow-lg group-hover:scale-105 group-active:scale-95 transition-all">
            <Camera className="w-5 h-5 stroke-[2.2]" />
          </div>
        </button>

        {/* Map / Routes Tab */}
        <button
          id="nav-tab-map"
          onClick={() => onTabChange('map')}
          className={`relative p-3 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeTab === 'map'
              ? 'text-white'
              : 'text-[#8e9192] hover:text-white'
          }`}
          title="Map & Timeline Stops"
        >
          {activeTab === 'map' && (
            <span className="absolute inset-0 rounded-full bg-white/15 backdrop-blur-sm -z-0 scale-95 animate-in zoom-in-95 duration-200" />
          )}
          <Compass className="w-5 h-5 relative z-10" />
        </button>

        {/* Profile / Stats Tab */}
        <button
          id="nav-tab-profile"
          onClick={() => onTabChange('profile')}
          className={`relative p-3 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeTab === 'profile'
              ? 'text-white'
              : 'text-[#8e9192] hover:text-white'
          }`}
          title="Passport & Stats"
        >
          {activeTab === 'profile' && (
            <span className="absolute inset-0 rounded-full bg-white/15 backdrop-blur-sm -z-0 scale-95 animate-in zoom-in-95 duration-200" />
          )}
          <User className="w-5 h-5 relative z-10" />
        </button>
      </nav>
    </div>
  );
};
