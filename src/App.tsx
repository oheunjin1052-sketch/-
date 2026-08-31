/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { INITIAL_JOURNEYS } from './data/initialJourneys';
import { JourneyEntry, TabType } from './types';
import { Header } from './components/Header';
import { JourneyGrid } from './components/JourneyGrid';
import { NarrativeModal } from './components/NarrativeModal';
import { AddJourneyModal } from './components/AddJourneyModal';
import { MapView } from './components/MapView';
import { ProfileView } from './components/ProfileView';
import { BottomNav } from './components/BottomNav';

const STORAGE_KEY = 'vivid_journeys_data_v1';

export default function App() {
  const [journeys, setJourneys] = useState<JourneyEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load journeys from local storage', e);
    }
    return INITIAL_JOURNEYS;
  });

  const [activeTab, setActiveTab] = useState<TabType>('gallery');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<JourneyEntry['category']>('All');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedJourney, setSelectedJourney] = useState<JourneyEntry | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(journeys));
    } catch (e) {
      console.error('Failed to save journeys to local storage', e);
    }
  }, [journeys]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setJourneys((prev) =>
      prev.map((j) => {
        if (j.id === id) {
          const nextFav = !j.isFavorite;
          showToast(nextFav ? `Added ${j.location} to favorites` : `Removed from favorites`);
          return {
            ...j,
            isFavorite: nextFav,
            likesCount: nextFav ? j.likesCount + 1 : Math.max(0, j.likesCount - 1),
          };
        }
        return j;
      })
    );

    if (selectedJourney && selectedJourney.id === id) {
      setSelectedJourney((prev) =>
        prev
          ? {
              ...prev,
              isFavorite: !prev.isFavorite,
              likesCount: !prev.isFavorite ? prev.likesCount + 1 : Math.max(0, prev.likesCount - 1),
            }
          : null
      );
    }
  };

  const handleAddJourney = (newJourney: JourneyEntry) => {
    setJourneys((prev) => [newJourney, ...prev]);
    showToast(`Logged new memory for ${newJourney.location}!`);
    setActiveTab('gallery');
  };

  const handleDeleteJourney = (id: string) => {
    setJourneys((prev) => prev.filter((j) => j.id !== id));
    showToast('Memory removed.');
  };

  const handleResetToDefaults = () => {
    setJourneys(INITIAL_JOURNEYS);
    showToast('Reset to original journey collection.');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setOnlyFavorites(false);
  };

  // Filter journeys for gallery view
  const filteredJourneys = journeys.filter((journey) => {
    if (onlyFavorites && !journey.isFavorite) {
      return false;
    }
    if (selectedCategory !== 'All' && journey.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesLocation = journey.location.toLowerCase().includes(q);
      const matchesCountry = journey.country.toLowerCase().includes(q);
      const matchesTitle = journey.title?.toLowerCase().includes(q);
      const matchesStory = journey.story?.toLowerCase().includes(q);
      const matchesTags = journey.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesLocation || matchesCountry || matchesTitle || matchesStory || matchesTags;
    }
    return true;
  });

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedCategory !== 'All' || onlyFavorites;

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-['Inter'] relative selection:bg-white selection:text-black">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-white text-[#131313] text-xs font-semibold font-['Montserrat'] shadow-2xl animate-in slide-in-from-top duration-200">
          {toastMessage}
        </div>
      )}

      {/* Conditional Views based on Active Tab */}
      {activeTab === 'gallery' && (
        <>
          <Header
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onlyFavorites={onlyFavorites}
            setOnlyFavorites={setOnlyFavorites}
            onOpenAdd={() => setIsAddModalOpen(true)}
            totalJourneys={journeys.length}
          />

          <main>
            <JourneyGrid
              journeys={filteredJourneys}
              onSelectJourney={setSelectedJourney}
              onToggleFavorite={handleToggleFavorite}
              onOpenAdd={() => setIsAddModalOpen(true)}
              onResetFilters={handleResetFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </main>
        </>
      )}

      {activeTab === 'map' && (
        <main>
          <MapView journeys={journeys} onSelectJourney={setSelectedJourney} />
        </main>
      )}

      {activeTab === 'profile' && (
        <main>
          <ProfileView
            journeys={journeys}
            onResetToDefaults={handleResetToDefaults}
            onSelectJourney={setSelectedJourney}
          />
        </main>
      )}

      {/* Floating Bottom Navigation Bar matching screenshot */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAddModal={() => setIsAddModalOpen(true)}
      />

      {/* Full-screen Narrative View Modal */}
      <NarrativeModal
        journey={selectedJourney}
        onClose={() => setSelectedJourney(null)}
        onToggleFavorite={handleToggleFavorite}
        onDeleteJourney={handleDeleteJourney}
      />

      {/* Add New Journey & Hotlink Image Modal */}
      <AddJourneyModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddJourney={handleAddJourney}
      />
    </div>
  );
}
