import React, { useState, useRef } from 'react';
import {
  X,
  Link as LinkIcon,
  Upload,
  Camera,
  MapPin,
  Calendar,
  Sparkles,
  Check,
  AlertCircle,
  Image as ImageIcon,
} from 'lucide-react';
import { JourneyEntry } from '../types';
import { HOTLINK_PRESETS } from '../data/initialJourneys';

interface AddJourneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddJourney: (journey: JourneyEntry) => void;
}

export const AddJourneyModal: React.FC<AddJourneyModalProps> = ({
  isOpen,
  onClose,
  onAddJourney,
}) => {
  const [imageUrl, setImageUrl] = useState('');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [country, setCountry] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [category, setCategory] = useState<JourneyEntry['category']>('City');
  const [aspectRatio, setAspectRatio] = useState<JourneyEntry['aspectRatio']>('tall');
  const [tags, setTags] = useState('');
  const [story, setStory] = useState('');
  const [camera, setCamera] = useState('Sony A7 IV');
  const [lens, setLens] = useState('35mm f/1.4');
  const [previewError, setPreviewError] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        if (loadEvt.target?.result) {
          setImageUrl(loadEvt.target.result as string);
          setPreviewError(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPreset = (preset: (typeof HOTLINK_PRESETS)[0]) => {
    setImageUrl(preset.url);
    setLocation(preset.location);
    setCountry(preset.country);
    setCategory(preset.category);
    setTags(preset.tags.join(', '));
    setTitle(preset.label);
    setPreviewError(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl || !location) return;

    const formattedDate = new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    const parsedTags = tags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    const newJourney: JourneyEntry = {
      id: `journey-${Date.now()}`,
      title: title || `${location} Journey`,
      location,
      country: country || 'International',
      date: formattedDate,
      imageUrl,
      aspectRatio,
      caption: story.slice(0, 90) + (story.length > 90 ? '...' : ''),
      story: story || `Memories captured at ${location}.`,
      tags: parsedTags.length > 0 ? parsedTags : ['#Travel', '#VividJourney'],
      coordinates: {
        lat: (Math.random() - 0.5) * 120 + 20,
        lng: (Math.random() - 0.5) * 240,
      },
      cameraInfo: {
        camera: camera || 'Digital Mirrorless',
        lens: lens || 'Prime Lens',
        iso: '400',
        aperture: 'f/2.8',
        shutter: '1/250s',
      },
      isFavorite: false,
      category,
      likesCount: 1,
    };

    onAddJourney(newJourney);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div
        className="relative w-full max-w-2xl max-h-[92vh] bg-[#1c1b1b] rounded-[24px] border border-white/15 shadow-2xl overflow-hidden flex flex-col text-[#e5e2e1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:px-7 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-['Montserrat'] text-white">
              Log New Journey
            </h2>
            <p className="text-xs text-[#8e9192] font-['Inter']">
              Hotlink any web image URL or upload your own photography
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#2a2a2a] hover:bg-[#353534] text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-7 overflow-y-auto space-y-5">
          {/* Image Source & Hotlink Section */}
          <div className="space-y-3">
            <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192]">
              Image Hotlink URL or File Upload *
            </label>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <LinkIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8e9192]" />
                <input
                  id="hotlink-url-input"
                  type="url"
                  placeholder="Paste image hotlink (e.g. https://images.unsplash.com/...)"
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setPreviewError(false);
                  }}
                  className="w-full bg-[#201f1f] text-sm text-[#e5e2e1] placeholder-[#717171] pl-9 pr-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/40 font-mono text-xs"
                  required
                />
              </div>

              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3.5 py-2.5 rounded-xl bg-[#2a2a2a] hover:bg-[#353534] text-xs font-semibold text-white border border-white/10 flex items-center gap-1.5 transition-colors"
                title="Upload from device"
              >
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">Upload</span>
              </button>
            </div>

            {/* Quick Presets for 1-Click Hotlinking */}
            <div className="space-y-1.5">
              <span className="text-[11px] text-[#8e9192] flex items-center gap-1 font-medium">
                <Sparkles className="w-3 h-3 text-amber-300" />
                Quick Hotlink Presets:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {HOTLINK_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-[#201f1f] hover:bg-[#2a2a2a] text-[#c4c7c8] hover:text-white border border-white/5 transition-colors"
                  >
                    + {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Image Preview Frame */}
            {imageUrl && (
              <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10 aspect-[16/9] max-h-48 flex items-center justify-center mt-2">
                {!previewError ? (
                  <img
                    src={imageUrl}
                    alt="Preview"
                    referrerPolicy="no-referrer"
                    onError={() => setPreviewError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4 text-amber-300 text-xs flex flex-col items-center gap-1">
                    <AlertCircle className="w-5 h-5" />
                    <span>Could not load image from this URL. Check format or CORS.</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Location and Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-1.5">
                Location Name *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8e9192]" />
                <input
                  id="journey-location-input"
                  type="text"
                  placeholder="e.g. Kyoto, Japan"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#201f1f] text-sm text-[#e5e2e1] pl-9 pr-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/40"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-1.5">
                Country
              </label>
              <input
                type="text"
                placeholder="e.g. Japan"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#201f1f] text-sm text-[#e5e2e1] px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/40"
              />
            </div>
          </div>

          {/* Title and Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-1.5">
                Story Title
              </label>
              <input
                type="text"
                placeholder="e.g. Whispering Bamboo Groves"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#201f1f] text-sm text-[#e5e2e1] px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/40"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-1.5">
                Date Visited
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8e9192]" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#201f1f] text-sm text-[#e5e2e1] pl-9 pr-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/40"
                />
              </div>
            </div>
          </div>

          {/* Category & Aspect Ratio */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as JourneyEntry['category'])}
                className="w-full bg-[#201f1f] text-sm text-[#e5e2e1] px-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/40"
              >
                <option value="City">City / Urban</option>
                <option value="Nature">Nature / Mountains</option>
                <option value="Coast">Coast / Ocean</option>
                <option value="Architecture">Architecture</option>
                <option value="Culture">Culture / Heritage</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-1.5">
                Card Aspect Ratio
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['tall', 'wide', 'square'] as const).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`py-2 rounded-xl text-xs font-semibold capitalize transition-colors ${
                      aspectRatio === ratio
                        ? 'bg-white text-[#131313]'
                        : 'bg-[#201f1f] text-[#c4c7c8] border border-white/10 hover:text-white'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-1.5">
              Tags (comma separated)
            </label>
            <input
              type="text"
              placeholder="#Rain, #StreetPhotography, #NightLife"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full bg-[#201f1f] text-sm text-[#e5e2e1] px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/40 font-mono text-xs"
            />
          </div>

          {/* Story / Narrative */}
          <div>
            <label className="block text-xs uppercase tracking-widest font-semibold text-[#8e9192] mb-1.5">
              Personal Narrative / Journal Reflection
            </label>
            <textarea
              rows={3}
              placeholder="What was the atmosphere, scent, sound, or feeling in this moment?..."
              value={story}
              onChange={(e) => setStory(e.target.value)}
              className="w-full bg-[#201f1f] text-sm text-[#e5e2e1] px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/40 resize-none font-['Inter']"
            />
          </div>

          {/* Footer Submit */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full bg-[#2a2a2a] hover:bg-[#353534] text-xs font-semibold text-[#c4c7c8] hover:text-white transition-colors"
            >
              Cancel
            </button>

            <button
              id="submit-new-journey-btn"
              type="submit"
              disabled={!imageUrl || !location}
              className="px-6 py-2.5 rounded-full bg-white text-[#131313] hover:bg-[#e2e2e2] disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-xs sm:text-sm font-['Montserrat'] transition-all shadow-lg active:scale-95 flex items-center gap-1.5"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Save Memory</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
