/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Globe, Moon, Sun, Bell, Search, Wrench } from 'lucide-react';
import { Language, PushNotification } from '../types';
import { DICTIONARY } from '../data/mockData';
import { SmkAmalBaktiLogo } from './Logos';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: PushNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<PushNotification[]>>;
}

export default function Navbar({
  language,
  setLanguage,
  darkMode,
  setDarkMode,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  notifications,
  setNotifications
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const dict = DICTIONARY[language];

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const navItems = [
    { id: 'home', label: dict.navHome },
    { id: 'dashboard', label: dict.navDashboard },
    { id: 'calendar', label: dict.navCalendar },
    { id: 'register', label: dict.navRegister },
    { id: 'admin', label: dict.navAdmin }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div 
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-2 cursor-pointer group"
            id="nav-logo"
          >
            <div className="p-1 rounded-xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 shadow-sm transition-transform group-hover:scale-105 duration-300">
              <SmkAmalBaktiLogo size={36} />
            </div>
            <div>
              <div className="font-sans font-bold text-base leading-tight tracking-tight text-gray-900 dark:text-white flex items-center gap-1.5">
                TKR <span className="text-brand-orange">SMK</span>
                <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wide bg-emerald-100/80 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50">
                  Akreditasi B
                </span>
              </div>
              <div className="text-[10px] font-mono tracking-widest text-brand-blue dark:text-neon-cyan font-bold">
                AMAL BAKTI
              </div>
            </div>
          </div>

          {/* Quick Search Bar (Desktop) */}
          <div className="hidden md:block flex-1 max-w-xs mx-6">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={dict.searchPlaceholder}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/60 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue dark:focus:ring-neon-cyan transition-all"
                id="search-input-desktop"
              />
              <Search className="absolute left-3 top-2 w-3.5 h-3.5 text-gray-400" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  activeTab === item.id
                    ? 'bg-brand-blue/10 dark:bg-neon-cyan/10 text-brand-blue dark:text-neon-cyan border-b-2 border-brand-blue dark:border-neon-cyan rounded-b-none'
                    : 'text-gray-600 hover:text-brand-orange dark:text-gray-300 dark:hover:text-neon-orange hover:bg-gray-100 dark:hover:bg-gray-900'
                }`}
                id={`nav-tab-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Utilities (Theme, Lang, Notification) */}
          <div className="flex items-center space-x-2">
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              className="p-2 rounded-lg text-gray-500 hover:text-brand-orange hover:bg-gray-100 dark:text-gray-400 dark:hover:text-neon-orange dark:hover:bg-gray-900 transition-colors"
              title={dict.language}
              id="btn-language-toggle"
            >
              <div className="flex items-center gap-1 text-[11px] font-bold tracking-wider font-mono">
                <Globe className="w-4 h-4" />
                <span>{language.toUpperCase()}</span>
              </div>
            </button>

            {/* Dark Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg text-gray-500 hover:text-brand-orange hover:bg-gray-100 dark:text-gray-400 dark:hover:text-neon-orange dark:hover:bg-gray-900 transition-colors"
              title={darkMode ? dict.lightMode : dict.darkMode}
              id="btn-theme-toggle"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notification Center */}
            <div className="relative">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="p-2 rounded-lg text-gray-500 hover:text-brand-orange hover:bg-gray-100 dark:text-gray-400 dark:hover:text-neon-orange dark:hover:bg-gray-900 transition-colors relative"
                id="btn-notification-bell"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {notifDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-80 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xl z-50 overflow-hidden"
                  id="notification-dropdown"
                >
                  <div className="p-3 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-950 dark:text-white flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-brand-blue" />
                      {dict.notifTitle} ({unreadCount})
                    </span>
                    {notifications.length > 0 && (
                      <button
                        onClick={handleClearAll}
                        className="text-[10px] font-mono text-brand-orange hover:underline font-bold"
                      >
                        {dict.clearAll}
                      </button>
                    )}
                  </div>

                  <div className="max-h-64 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-800">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-gray-500 dark:text-gray-400">
                        {dict.noNotif}
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50 ${
                            !n.isRead ? 'bg-brand-blue/5 dark:bg-brand-blue/10' : ''
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <span className="text-[11px] font-bold text-gray-900 dark:text-white">
                              {language === 'id' ? n.titleId : n.titleEn}
                            </span>
                            {!n.isRead && (
                              <button
                                onClick={() => handleMarkAsRead(n.id)}
                                className="text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded bg-brand-orange/10 text-brand-orange hover:bg-brand-orange/25"
                              >
                                Mark Read
                              </button>
                            )}
                          </div>
                          <p className="text-[10px] text-gray-600 dark:text-gray-300 mt-1 leading-snug">
                            {language === 'id' ? n.messageId : n.messageEn}
                          </p>
                          <span className="text-[9px] text-gray-400 dark:text-gray-500 font-mono mt-1 block">
                            {n.timestamp}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-brand-orange hover:bg-gray-100 dark:text-gray-400 dark:hover:text-neon-orange dark:hover:bg-gray-950 transition-colors"
              id="btn-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-2 pb-4 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 shadow-inner" id="mobile-menu-drawer">
          <div className="flex flex-col space-y-1">
            {/* Search (Mobile) */}
            <div className="pb-2 pt-1">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={dict.searchPlaceholder}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-gray-300 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
                  id="search-input-mobile"
                />
                <Search className="absolute left-3 top-2 w-3.5 h-3.5 text-gray-400" />
              </div>
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  activeTab === item.id
                    ? 'bg-brand-blue/10 dark:bg-neon-cyan/10 text-brand-blue dark:text-neon-cyan border-l-4 border-brand-blue dark:border-neon-cyan'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
