/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Calendar, BookOpen, Users, Trophy, ChevronRight, Zap } from 'lucide-react';
import { Language } from '../types';
import { DICTIONARY } from '../data/mockData';
import { TkrBadgeLogo, SmkAmalBaktiLogo } from './Logos';

interface HeroProps {
  language: Language;
  setActiveTab: (tab: string) => void;
  studentPoints: number;
}

export default function Hero({ language, setActiveTab, studentPoints }: HeroProps) {
  const dict = DICTIONARY[language];

  return (
    <div className="relative overflow-hidden bg-gray-50 dark:bg-gray-950 border-b border-gray-100 dark:border-gray-900 transition-colors duration-300 py-16 px-4 sm:px-6 lg:px-8">
      {/* Dynamic Futuristic Mesh Background */}
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-100 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-blue/10 dark:bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-orange/10 dark:bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left column: Text Content */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-brand-orange/10 text-brand-orange dark:bg-brand-orange/20 border border-brand-orange/30">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Futuristic Automotive Education</span>
          </div>

          <h1 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight text-gray-900 dark:text-white">
            {dict.title.split(' ')[0]} {dict.title.split(' ')[1]}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-neon-orange to-brand-blue dark:to-neon-cyan">
              {dict.title.split(' ').slice(2).join(' ')}
            </span>
          </h1>

          <p className="font-sans text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed">
            {dict.subtitle}
          </p>

          {/* Official Logos & Accreditation Credentials */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center gap-3 p-3 bg-white/70 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-800/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm">
              <div className="p-1 rounded-xl bg-white dark:bg-gray-950 border border-gray-150 dark:border-gray-900 shrink-0 shadow-sm">
                <SmkAmalBaktiLogo size={46} />
              </div>
              <div className="p-1 rounded-xl bg-white dark:bg-gray-950 border border-gray-150 dark:border-gray-900 shrink-0 shadow-sm">
                <TkrBadgeLogo size={46} />
              </div>
              <div className="h-10 w-px bg-gray-200 dark:bg-gray-800" />
              <div className="text-left pr-2">
                <div className="text-[9px] font-mono font-black tracking-widest text-emerald-600 dark:text-emerald-400 uppercase leading-none">
                  OFFICIAL DEPARTMENT
                </div>
                <div className="text-sm font-black text-gray-900 dark:text-white font-sans mt-1 flex items-center gap-1.5 leading-none">
                  Terakreditasi B
                  <span className="px-1.5 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50">
                    BAN-PDM
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Action Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-blue animate-pulse" />
              SOP Industri Standard
            </span>
            <span className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse" />
              Bengkel Bersertifikat
            </span>
            <span className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Kombinasi AI & IoT
            </span>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-wrap gap-3 pt-4">
            <button
              onClick={() => setActiveTab('register')}
              className="px-6 py-3 rounded-xl bg-brand-orange hover:bg-neon-orange text-white text-xs font-bold tracking-wider uppercase shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/50 flex items-center gap-2 transform active:scale-95 transition-all cursor-pointer"
              id="hero-btn-apply"
            >
              {dict.applyNow}
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-6 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-xs font-bold tracking-wider uppercase hover:border-brand-blue dark:hover:border-neon-cyan flex items-center gap-2 transform active:scale-95 transition-all cursor-pointer"
              id="hero-btn-learn"
            >
              <BookOpen className="w-4 h-4 text-brand-blue dark:text-neon-cyan" />
              {dict.navDashboard}
            </button>
          </div>
        </div>

        {/* Right column: High-Tech Interactive Visual Panel */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0">
          <div className="relative mx-auto max-w-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white/60 dark:bg-gray-900/60 backdrop-blur-md shadow-2xl overflow-hidden group">
            {/* Ambient visual overlay elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/10 rounded-bl-full pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              </div>
              <span className="text-[10px] font-mono tracking-widest text-gray-400 dark:text-gray-500 font-bold uppercase">
                SYSTEM CORE ONLINE
              </span>
            </div>

            {/* Simulated TKR Student Profile HUD */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
                    alt="Student avatar"
                    className="w-12 h-12 rounded-xl object-cover border-2 border-brand-orange"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-brand-blue text-white">
                    <Zap className="w-3 h-3 animate-bounce" />
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 dark:text-white">
                    Andika Wijaya
                  </h4>
                  <p className="text-[10px] text-brand-blue dark:text-neon-cyan font-mono">
                    ID: AMAL-TKR-202604
                  </p>
                </div>
              </div>

              {/* Stats Progress block */}
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 space-y-3">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-gray-500 dark:text-gray-400">Total XP Points:</span>
                  <span className="font-mono font-bold text-brand-orange">{studentPoints} XP</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-brand-orange to-brand-blue h-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, (studentPoints / 1000) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[9px] text-gray-400 font-mono">
                  <span>LEVEL 2 (Intermediate)</span>
                  <span>Goal: 1000 XP</span>
                </div>
              </div>

              {/* Specialization Tags */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider text-left">
                  TKR Main Specialties
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="p-2 rounded bg-brand-blue/5 border border-brand-blue/10 text-[10px] font-bold text-brand-blue dark:text-neon-cyan flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                    Engine Overhaul
                  </div>
                  <div className="p-2 rounded bg-brand-orange/5 border border-brand-orange/10 text-[10px] font-bold text-brand-orange dark:text-neon-orange flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    ECU Diagnostics
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Stats Row */}
      <div className="max-w-7xl mx-auto mt-16 border-t border-gray-100 dark:border-gray-900 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-center shadow-sm">
            <div className="mx-auto w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-3">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-xl md:text-2xl font-black text-gray-900 dark:text-white font-mono">
              340+
            </div>
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mt-1">
              {dict.totalStudents}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-center shadow-sm">
            <div className="mx-auto w-10 h-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-3">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="text-xl md:text-2xl font-black text-gray-900 dark:text-white font-mono">
              5
            </div>
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mt-1">
              {dict.pioneerLabel.replace(':', '')}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-center shadow-sm">
            <div className="mx-auto w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-600 mb-3">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="text-xl md:text-2xl font-black text-gray-900 dark:text-white font-mono">
              18+
            </div>
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mt-1">
              {dict.alumniSuccess}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-center shadow-sm">
            <div className="mx-auto w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600 mb-3">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="text-xl md:text-2xl font-black text-gray-900 dark:text-white font-mono">
              12+
            </div>
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mt-1">
              {dict.partnerIndustries}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
