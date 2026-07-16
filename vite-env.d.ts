/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, MapPin, Tag, Filter, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { CalendarEvent, Language } from '../types';
import { DICTIONARY } from '../data/mockData';

interface AcademicCalendarProps {
  language: Language;
  events: CalendarEvent[];
}

export default function AcademicCalendar({ language, events }: AcademicCalendarProps) {
  const dict = DICTIONARY[language];
  const [activeFilter, setActiveFilter] = useState<'all' | 'academic' | 'workshop' | 'exhibition' | 'exam'>('all');

  const filteredEvents = events.filter(e => {
    if (activeFilter === 'all') return true;
    return e.category === activeFilter;
  });

  const getCategoryColor = (category: CalendarEvent['category']) => {
    switch (category) {
      case 'academic': return 'bg-brand-blue/10 text-brand-blue dark:text-neon-cyan border-brand-blue/30';
      case 'exam': return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30';
      case 'exhibition': return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30';
      case 'workshop': return 'bg-brand-orange/10 text-brand-orange dark:text-neon-orange border-brand-orange/30';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="py-12 bg-gray-50 dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="text-left">
            <h2 className="text-2xl sm:text-3xl font-black font-sans text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-6 h-6 text-brand-orange" />
              {dict.navCalendar}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {language === 'id'
                ? 'Pantau timeline uji kompetensi, jadwal magang astra, sertifikasi kompetensi keahlian mandiri, serta agenda penting lainnya.'
                : 'Monitor competency assessments, Astra internships, industrial certification, and other scholastic timelines.'
              }
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1 bg-white dark:bg-gray-900 p-1 rounded-xl border border-gray-200 dark:border-gray-800 self-start md:self-end">
            {(['all', 'academic', 'workshop', 'exhibition', 'exam'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-brand-blue text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-brand-blue'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar Interactive Grid & Timeline layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Side: Mock Calendar Grid (Visual Accent) */}
          <div className="lg:col-span-5 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 bg-white dark:bg-gray-900 shadow-sm text-left">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3 mb-3">
              <span className="text-xs font-bold font-sans text-gray-900 dark:text-white">
                July 2026
              </span>
              <div className="flex gap-1">
                <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-xs">
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-xs">
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Calendar Numbers Grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono mb-2 text-gray-400">
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono">
              {/* padding for grid start */}
              {Array.from({ length: 3 }).map((_, i) => (
                <span key={`pad-${i}`} className="p-1.5 text-gray-200 dark:text-gray-800">·</span>
              ))}
              {Array.from({ length: 28 }).map((_, i) => {
                const day = i + 1;
                // Highlight some active calendar days
                const isUKK = day === 20;
                const isAstra = day === 10;
                const isDiag = day === 14;

                let classes = 'p-1.5 rounded-lg text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800';
                if (isUKK) classes = 'p-1.5 rounded-lg bg-red-500 text-white font-bold shadow-sm';
                if (isAstra) classes = 'p-1.5 rounded-lg bg-brand-orange text-white font-bold shadow-sm';
                if (isDiag) classes = 'p-1.5 rounded-lg bg-brand-blue text-white font-bold shadow-sm';

                return (
                  <span key={day} className={`cursor-pointer transition-colors ${classes}`}>
                    {day}
                  </span>
                );
              })}
            </div>

            {/* Quick Map Legend */}
            <div className="border-t border-gray-100 dark:border-gray-800 pt-3 mt-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[10px] font-medium text-gray-500">
                <span className="w-2 h-2 rounded bg-red-500 block" />
                <span>UKK Assessment (Red)</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-medium text-gray-500">
                <span className="w-2 h-2 rounded bg-brand-orange block" />
                <span>Practice/Internship (Orange)</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-medium text-gray-500">
                <span className="w-2 h-2 rounded bg-brand-blue block" />
                <span>General Lessons (Blue)</span>
              </div>
            </div>
          </div>

          {/* Right Side: Listed Details */}
          <div className="lg:col-span-7 space-y-4">
            {filteredEvents.length === 0 ? (
              <div className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-center text-gray-400">
                {language === 'id' ? 'Tidak ada agenda kegiatan di kategori ini.' : 'No events scheduled for this category.'}
              </div>
            ) : (
              filteredEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-gray-200 dark:border-gray-800 p-5 bg-white dark:bg-gray-900 text-left hover:border-brand-blue/30 dark:hover:border-neon-cyan/30 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  id={`event-item-${ev.id}`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border ${getCategoryColor(ev.category)}`}>
                        {ev.category}
                      </span>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {ev.date}
                      </span>
                    </div>

                    <h3 className="text-xs font-bold text-gray-900 dark:text-white font-sans">
                      {language === 'id' ? ev.titleId : ev.titleEn}
                    </h3>

                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 dark:text-gray-400">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                      <span>{language === 'id' ? ev.locationId : ev.locationEn}</span>
                    </div>
                  </div>

                  <button className="self-start sm:self-center px-4 py-2 rounded-xl bg-gray-50 hover:bg-brand-blue/10 text-gray-700 hover:text-brand-blue dark:bg-gray-950 dark:text-gray-300 dark:hover:text-neon-cyan text-[10px] font-bold border border-gray-200 dark:border-gray-800 transition-all cursor-pointer">
                    {language === 'id' ? 'Ingatkan Saya' : 'Notify Me'}
                  </button>
                </div>
              ))
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
