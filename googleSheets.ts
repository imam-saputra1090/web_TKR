/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camera, Heart, Eye, Filter, Calendar } from 'lucide-react';
import { StudentActivity, Language } from '../types';

interface InteractiveGalleryProps {
  language: Language;
  activities: StudentActivity[];
  setActivities: React.Dispatch<React.SetStateAction<StudentActivity[]>>;
}

export default function InteractiveGallery({ language, activities, setActivities }: InteractiveGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'kegiatan' | 'prestasi' | 'workshop'>('all');
  const [selectedActivity, setSelectedActivity] = useState<StudentActivity | null>(null);

  const filteredActivities = activities.filter(act => {
    if (activeFilter === 'all') return true;
    return act.category === activeFilter;
  });

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent modal from opening
    setActivities(prev =>
      prev.map(act => (act.id === id ? { ...act, likes: act.likes + 1 } : act))
    );
  };

  return (
    <div className="py-12 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="text-left">
            <h2 className="text-2xl sm:text-3xl font-black font-sans text-gray-900 dark:text-white flex items-center gap-2">
              <Camera className="w-6 h-6 text-brand-orange" />
              {language === 'id' ? 'Galeri Praktikum & Prestasi' : 'Practice & Achievement Gallery'}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {language === 'id' 
                ? 'Dokumentasi nyata kegiatan praktek bengkel otomotif, servis berkala, dan medali kejuaraan siswa kami.'
                : 'Real documentation of automotive workshop practice, periodic services, and students championship medals.'
              }
            </p>
          </div>

          {/* Filter Pill Tabs */}
          <div className="flex flex-wrap gap-1 bg-gray-50 dark:bg-gray-950 p-1 rounded-xl border border-gray-200 dark:border-gray-800 self-start md:self-end">
            {(['all', 'workshop', 'kegiatan', 'prestasi'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-brand-orange to-neon-orange text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-brand-orange dark:hover:text-neon-orange'
                }`}
              >
                {filter === 'all' ? (language === 'id' ? 'Semua' : 'All') : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredActivities.map((act) => (
            <div
              key={act.id}
              onClick={() => setSelectedActivity(act)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-brand-blue/30 dark:hover:border-neon-cyan/30 transition-all duration-300 transform hover:-translate-y-1"
              id={`gallery-item-${act.id}`}
            >
              {/* Image Frame */}
              <div className="relative aspect-video w-full overflow-hidden bg-gray-200">
                <img
                  src={act.imageUrl}
                  alt={language === 'id' ? act.titleId : act.titleEn}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Dark Hover Overlay with icons */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <div className="p-2.5 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-brand-orange transition-colors">
                    <Eye className="w-4 h-4" />
                  </div>
                  <button
                    onClick={(e) => handleLike(act.id, e)}
                    className="p-2.5 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-red-500 transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                </div>

                {/* Category Pill tag */}
                <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-widest rounded bg-brand-blue dark:bg-brand-blue text-white shadow-md">
                  {act.category}
                </span>
              </div>

              {/* Text Context card */}
              <div className="p-4 text-left">
                <div className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-gray-500 font-mono mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{act.date}</span>
                </div>
                
                <h3 className="text-xs font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-brand-orange transition-colors">
                  {language === 'id' ? act.titleId : act.titleEn}
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                  {language === 'id' ? act.descriptionId : act.descriptionEn}
                </p>

                {/* Card footer metrics */}
                <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-900 pt-3 mt-3">
                  <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500 uppercase">
                    SMK AMAL BAKTI
                  </span>
                  
                  <button
                    onClick={(e) => handleLike(act.id, e)}
                    className="flex items-center gap-1 text-[10px] font-semibold text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                    <span>{act.likes}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Interactive Lightbox Modal */}
        {selectedActivity && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedActivity(null)}
            id="gallery-lightbox"
          >
            <div
              className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedActivity(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-brand-orange transition-colors text-xs font-bold"
              >
                ✕
              </button>

              <img
                src={selectedActivity.imageUrl}
                alt={language === 'id' ? selectedActivity.titleId : selectedActivity.titleEn}
                className="w-full aspect-video object-cover"
                referrerPolicy="no-referrer"
              />

              <div className="p-6 text-left">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-brand-orange/20 text-brand-orange">
                    {selectedActivity.category}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                    {selectedActivity.date}
                  </span>
                </div>

                <h3 className="text-lg font-black text-gray-900 dark:text-white font-sans">
                  {language === 'id' ? selectedActivity.titleId : selectedActivity.titleEn}
                </h3>
                
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                  {language === 'id' ? selectedActivity.descriptionId : selectedActivity.descriptionEn}
                </p>

                {/* Interactive Action inside lightbox */}
                <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-800 pt-4 mt-4">
                  <span className="text-xs font-bold font-mono text-brand-blue dark:text-neon-cyan">
                    AUTOMOTIVE DIVISION
                  </span>
                  <button
                    onClick={(e) => handleLike(selectedActivity.id, e)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white text-xs font-bold transition-all"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                    <span>{selectedActivity.likes} {language === 'id' ? 'Suka' : 'Likes'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
