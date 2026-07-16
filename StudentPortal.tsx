/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Wrench, Disc, Zap, Cpu, TrendingUp, Trophy, RefreshCw, 
  Flame, CheckCircle, Award, CheckSquare, HelpCircle, ArrowRight, ShieldAlert 
} from 'lucide-react';
import { TkrSubject, StudentProgress, Badge, Language } from '../types';
import { TKR_SUBJECTS, LEADERBOARD_INITIAL, DICTIONARY } from '../data/mockData';

interface LearningDashboardProps {
  language: Language;
  studentProgress: StudentProgress;
  setStudentProgress: React.Dispatch<React.SetStateAction<StudentProgress>>;
  addNotification: (titleId: string, titleEn: string, msgId: string, msgEn: string, type: 'info' | 'warning' | 'achievement') => void;
}

const BADGES_DATABASE: Badge[] = [
  {
    id: 'badge-1',
    nameId: 'Pioneer TKR',
    nameEn: 'TKR Pioneer',
    descriptionId: 'Mulai petualangan belajar otomotif pertama Anda.',
    descriptionEn: 'Start your very first automotive learning adventure.',
    icon: '🚀',
    unlockedAt: ''
  },
  {
    id: 'badge-pmkr',
    nameId: 'Engine Maestro',
    nameEn: 'Engine Maestro',
    descriptionId: 'Menjawab kuis PMKR (Mesin Kendaraan) dengan nilai sempurna.',
    descriptionEn: 'Answered PMKR (Engine Maintenance) quiz with a perfect score.',
    icon: '🔧',
    unlockedAt: ''
  },
  {
    id: 'badge-pstkr',
    nameId: 'Chassis General',
    nameEn: 'Chassis General',
    descriptionId: 'Menjawab kuis PSTKR (Sasis & Rem) dengan nilai sempurna.',
    descriptionEn: 'Answered PSTKR (Chassis & Brakes) quiz with a perfect score.',
    icon: '🛑',
    unlockedAt: ''
  },
  {
    id: 'badge-pkkr',
    nameId: 'Circuit Wizard',
    nameEn: 'Circuit Wizard',
    descriptionId: 'Menjawab kuis PKKR (Kelistrikan) dengan nilai sempurna.',
    descriptionEn: 'Answered PKKR (Electrical) quiz with a perfect score.',
    icon: '⚡',
    unlockedAt: ''
  },
  {
    id: 'badge-oto',
    nameId: 'ECU Diagnostician',
    nameEn: 'ECU Diagnostician',
    descriptionId: 'Menjawab kuis Ototronik (Sistem Kontrol) dengan nilai sempurna.',
    descriptionEn: 'Answered Ototronik (Control Systems) quiz with a perfect score.',
    icon: '📟',
    unlockedAt: ''
  },
  {
    id: 'badge-pkk',
    nameId: 'Garage Tycoon',
    nameEn: 'Garage Tycoon',
    descriptionId: 'Menjawab kuis KIK (Kreativitas, Inovasi, dan Kewirausahaan) dengan nilai sempurna.',
    descriptionEn: 'Answered KIK (Creativity, Innovation, & Entrepreneurship) quiz with a perfect score.',
    icon: '📈',
    unlockedAt: ''
  }
];

export default function LearningDashboard({
  language,
  studentProgress,
  setStudentProgress,
  addNotification
}: LearningDashboardProps) {
  const dict = DICTIONARY[language];
  
  // States
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('pmkr');
  const [activeSubTab, setActiveSubTab] = useState<'theory' | 'practice' | 'quiz'>('theory');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [syncTime, setSyncTime] = useState<string>('Never');
  const [practiceCompleted, setPracticeCompleted] = useState<Record<string, boolean>>({});

  // Get current active subject
  const currentSubject = TKR_SUBJECTS.find(s => s.id === selectedSubjectId) || TKR_SUBJECTS[0];

  // Helper to get Lucide Icon dynamically
  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return <Wrench className="w-5 h-5" />;
      case 'Disc': return <Disc className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      default: return <Wrench className="w-5 h-5" />;
    }
  };

  // Handle Practice checkbox toggle
  const togglePracticeStep = (subjectId: string, index: number) => {
    const key = `${subjectId}-${index}`;
    const updated = { ...practiceCompleted, [key]: !practiceCompleted[key] };
    setPracticeCompleted(updated);

    // If all steps completed, give 20 XP!
    const stepsLength = currentSubject.practicalStepsId.length;
    const completedForThisSubject = Array.from({ length: stepsLength }).every(
      (_, i) => updated[`${subjectId}-${i}`]
    );

    if (completedForThisSubject && !studentProgress.completedSubjectIds.includes(subjectId)) {
      setStudentProgress(prev => ({
        ...prev,
        completedSubjectIds: [...prev.completedSubjectIds, subjectId],
        points: prev.points + 100
      }));
      addNotification(
        'Langkah Praktek Selesai!',
        'Practical Steps Completed!',
        `Selamat! Anda menyelesaikan praktek mandiri ${currentSubject.titleId} dan mendapat +100 XP!`,
        `Congratulations! You completed the practical steps of ${currentSubject.titleEn} and gained +100 XP!`,
        'achievement'
      );
    }
  };

  // Reset quiz states when changing subject
  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(null);
  }, [selectedSubjectId]);

  // Handle Quiz selection
  const selectOption = (questionId: string, optionIndex: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  // Handle Quiz submit
  const handleQuizSubmit = () => {
    let correctCount = 0;
    const questions = currentSubject.quizQuestions;
    
    questions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    const isPerfect = correctCount === questions.length;
    const scorePct = Math.round((correctCount / questions.length) * 100);
    setQuizScore(scorePct);
    setQuizSubmitted(true);

    // If perfect, unlock corresponding badge and grant extra points
    if (isPerfect) {
      const badgeId = `badge-${selectedSubjectId}`;
      const alreadyHasBadge = studentProgress.badges.some(b => b.id === badgeId);

      const updatedProgress = { ...studentProgress };
      let updatedPoints = updatedProgress.points + 150; // Perfect score bonus

      const badgeData = BADGES_DATABASE.find(b => b.id === badgeId);
      let newBadges = [...updatedProgress.badges];

      if (badgeData && !alreadyHasBadge) {
        const unlockedBadge: Badge = {
          ...badgeData,
          unlockedAt: new Date().toLocaleDateString()
        };
        newBadges.push(unlockedBadge);
        
        addNotification(
          dict.unlockedBadge,
          dict.unlockedBadge,
          `Anda berhasil membuka lencana: "${badgeData.nameId}" karena nilai sempurna!`,
          `You have unlocked the badge: "${badgeData.nameEn}" for scoring perfectly!`,
          'achievement'
        );
      }

      setStudentProgress({
        ...updatedProgress,
        points: updatedPoints,
        badges: newBadges,
        quizHighscores: {
          ...updatedProgress.quizHighscores,
          [selectedSubjectId]: scorePct
        }
      });
    } else {
      // Just normal scoring points
      const pointsReward = correctCount * 40;
      setStudentProgress(prev => ({
        ...prev,
        points: prev.points + pointsReward,
        quizHighscores: {
          ...prev.quizHighscores,
          [selectedSubjectId]: Math.max(prev.quizHighscores[selectedSubjectId] || 0, scorePct)
        }
      }));

      addNotification(
        'Kuis Selesai!',
        'Quiz Finished!',
        `Anda berhasil menjawab ${correctCount} pertanyaan dengan benar. Mendapatkan +${correctCount * 40} XP.`,
        `You successfully answered ${correctCount} questions correctly. Earned +${correctCount * 40} XP.`,
        'info'
      );
    }
  };

  // Synchronize Offline state simulation
  const handleSyncOffline = () => {
    setSyncing(true);
    addNotification(
      'Memulai Sinkronisasi...',
      'Starting Sync...',
      'Mengunggah data pembelajaran luring Anda ke database utama SMK Amal Bakti.',
      'Uploading your offline learning progress to SMK Amal Bakti primary database.',
      'info'
    );

    setTimeout(() => {
      setSyncing(false);
      const nowStr = new Date().toLocaleTimeString();
      setSyncTime(nowStr);
      addNotification(
        dict.offlineStatus,
        dict.offlineStatus,
        `Sinkronisasi sukses pada pukul ${nowStr}. Semua materi terunduh untuk akses luring.`,
        `Sync successful at ${nowStr}. All learning materials cached for offline study.`,
        'info'
      );
    }, 1800);
  };

  // Simulated Leaderboard sorting and addition
  const getLeaderboard = () => {
    const list = [...LEADERBOARD_INITIAL];
    const userIndex = list.findIndex(u => u.isCurrentUser);
    if (userIndex !== -1) {
      list[userIndex].points = studentProgress.points;
      list[userIndex].badgesCount = studentProgress.badges.length;
    }
    // Re-rank
    return list
      .sort((a, b) => b.points - a.points)
      .map((user, idx) => ({ ...user, rank: idx + 1 }));
  };

  const currentLeaderboard = getLeaderboard();

  return (
    <div className="py-12 bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP PANEL: Career & Personal Learning Progress Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* Stats Summary Widget */}
          <div className="lg:col-span-8 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 text-left relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-bl-full pointer-events-none" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Award className="w-5 h-5 text-brand-orange" />
              {language === 'id' ? 'Dashboard Belajar Otomotif Anda' : 'Your Automotive Learning Hub'}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
              {language === 'id' 
                ? 'Pantau perkembangan pemahaman teori, kecakapan praktek di bengkel, dan buka sertifikat keahlian di bawah.'
                : 'Monitor theory progress, workshop practical skills, and unlock micro-credentials below.'
              }
            </p>

            {/* Quick KPIs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-brand-blue/5 border border-brand-blue/10">
                <span className="text-[10px] uppercase font-mono font-bold text-brand-blue dark:text-neon-cyan">
                  {dict.pointsEarned.split(' ')[0]} {dict.pointsEarned.split(' ')[1] || 'Points'}
                </span>
                <p className="text-xl font-black text-gray-900 dark:text-white font-mono mt-1">
                  {studentProgress.points} XP
                </p>
              </div>

              <div className="p-4 rounded-xl bg-brand-orange/5 border border-brand-orange/10">
                <span className="text-[10px] uppercase font-mono font-bold text-brand-orange">
                  {dict.dailyStreak}
                </span>
                <p className="text-xl font-black text-gray-900 dark:text-white font-mono mt-1 flex items-center gap-1.5">
                  <Flame className="w-5 h-5 text-brand-orange animate-bounce" />
                  {studentProgress.dailyStreak} {language === 'id' ? 'Hari' : 'Days'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                <span className="text-[10px] uppercase font-mono font-bold text-green-600">
                  {language === 'id' ? 'Kuis Selesai' : 'Quiz Cleared'}
                </span>
                <p className="text-xl font-black text-gray-900 dark:text-white font-mono mt-1">
                  {Object.keys(studentProgress.quizHighscores).length} / 5
                </p>
              </div>

              <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10">
                <span className="text-[10px] uppercase font-mono font-bold text-purple-600">
                  {language === 'id' ? 'Lencana Dibuka' : 'Badges Earned'}
                </span>
                <p className="text-xl font-black text-gray-900 dark:text-white font-mono mt-1">
                  {studentProgress.badges.length}
                </p>
              </div>
            </div>
          </div>

          {/* Offline Sync & Study Habit Reminder Card */}
          <div className="lg:col-span-4 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 text-left flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                  <RefreshCw className={`w-4 h-4 text-brand-blue ${syncing ? 'animate-spin' : ''}`} />
                  {language === 'id' ? 'Akses Luring & Sinkronisasi' : 'Offline Access & Sync'}
                </h3>
                <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold bg-green-100 text-green-800 dark:bg-green-950/50 dark:text-green-400">
                  Local Storage DB
                </span>
              </div>

              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
                {language === 'id'
                  ? 'Aplikasi ini mendukung sinkronisasi database luring. Anda dapat mengunduh semua materi belajar TKR ke ponsel Anda agar tetap bisa diakses tanpa internet.'
                  : 'This application supports offline sync. Download all TKR materials onto your device so you can study in the workshop without active connection.'
                }
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] font-mono border-t border-gray-100 dark:border-gray-800 pt-3">
                <span className="text-gray-400">Last Synced:</span>
                <span className="text-gray-700 dark:text-gray-300 font-bold">{syncTime}</span>
              </div>

              <button
                onClick={handleSyncOffline}
                disabled={syncing}
                className="w-full py-2 px-3 rounded-lg text-xs font-bold text-white bg-brand-blue hover:bg-brand-blue/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                id="btn-sync-offline"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                {syncing ? (language === 'id' ? 'Menyinkronkan...' : 'Syncing...') : dict.syncOffline}
              </button>
            </div>
          </div>

        </div>

        {/* MIDDLE SECTION: MAIN TKR STUDY CURRICULUM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Menu Selection Tabs (5 Core TKR Specialties) & Sub-Material Display */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 5 TKR Subject Buttons Row */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" id="tkr-menus">
              {TKR_SUBJECTS.map((sub) => {
                const isActive = sub.id === selectedSubjectId;
                const isCleared = studentProgress.completedSubjectIds.includes(sub.id) || (studentProgress.quizHighscores[sub.id] >= 100);
                return (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedSubjectId(sub.id)}
                    className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden cursor-pointer ${
                      isActive
                        ? 'border-brand-orange bg-brand-orange/5 text-brand-orange shadow-md dark:bg-brand-orange/10'
                        : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-brand-blue/30'
                    }`}
                    id={`subject-tab-${sub.id}`}
                  >
                    {/* Tiny completed green check badge */}
                    {isCleared && (
                      <span className="absolute top-1 right-1">
                        <CheckCircle className="w-3.5 h-3.5 text-green-500 fill-current" />
                      </span>
                    )}
                    
                    <div className="mb-2">
                      {getSubjectIcon(sub.icon)}
                    </div>
                    <div className="font-sans font-bold text-[11px] leading-tight line-clamp-1">
                      {language === 'id' ? sub.titleId : sub.titleEn}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Core Subject Details Layout Box */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-sm text-left">
              
              {/* Header inside course details */}
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-black text-gray-900 dark:text-white font-sans">
                      {language === 'id' ? currentSubject.titleId : currentSubject.titleEn}
                    </h3>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                      {language === 'id' ? currentSubject.descriptionId : currentSubject.descriptionEn}
                    </p>
                  </div>

                  {/* Level gauge for current selected subject */}
                  <div className="self-start sm:self-center px-3 py-1 rounded-full bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-neon-cyan font-mono text-[10px] font-bold">
                    XP Reward: +150 XP
                  </div>
                </div>

                {/* Sub-Tabs Selector inside Subject */}
                <div className="flex gap-2 mt-6 border-t border-gray-100 dark:border-gray-800 pt-4">
                  {(['theory', 'practice', 'quiz'] as const).map((tab) => {
                    const label = tab === 'theory' 
                      ? dict.theoryTab 
                      : tab === 'practice' 
                        ? dict.practiceTab 
                        : dict.quizTab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setActiveSubTab(tab)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          activeSubTab === tab
                            ? 'bg-brand-blue text-white shadow'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                        id={`sub-tab-${tab}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Course content display frame */}
              <div className="p-6 min-h-[300px]">
                
                {/* 1. THEORY TAB PANEL */}
                {activeSubTab === 'theory' && (
                  <div className="space-y-4 animate-fadeIn" id="theory-panel">
                    <div className="prose dark:prose-invert max-w-none">
                      <h4 className="text-xs font-bold font-mono text-brand-orange uppercase tracking-wider">
                        Teknologi Inti Otomotif:
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-sans pt-2">
                        {language === 'id' ? currentSubject.theoryId : currentSubject.theoryEn}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-yellow-100 dark:border-yellow-950/50 bg-yellow-50/50 dark:bg-yellow-950/20 flex gap-3 text-left">
                      <ShieldAlert className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-bold text-yellow-800 dark:text-yellow-300">
                          {language === 'id' ? 'Prosedur K3 Keselamatan Kerja' : 'Industrial Safety (HSE) Protocol'}
                        </h5>
                        <p className="text-[11px] text-yellow-700 dark:text-yellow-400 mt-1 leading-relaxed">
                          {language === 'id'
                            ? 'Selalu gunakan pakaian kerja (pack/bengkel), kacamata pelindung saat mengelas atau mengetes busi, dan pastikan ganjal roda dipasang saat menggunakan dongkrak hidrolik!'
                            : 'Always wear proper workshop coveralls, protective goggles when welding or testing spark plugs, and verify wheel chocks are applied when lifting vehicles!'
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. PRACTICE CHECKLIST PANEL */}
                {activeSubTab === 'practice' && (
                  <div className="space-y-4 animate-fadeIn" id="practice-panel">
                    <h4 className="text-xs font-bold font-mono text-brand-blue dark:text-neon-cyan uppercase tracking-wider mb-2">
                      {language === 'id' ? 'Langkah Kerja Praktek Bengkel Mandiri:' : 'Workshop Practical Steps Log:'}
                    </h4>

                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                      {currentSubject.practicalStepsId.map((step, idx) => {
                        const stepKey = `${selectedSubjectId}-${idx}`;
                        const isDone = practiceCompleted[stepKey] || false;
                        const text = language === 'id' ? step : currentSubject.practicalStepsEn[idx];
                        return (
                          <div
                            key={idx}
                            onClick={() => togglePracticeStep(selectedSubjectId, idx)}
                            className="flex items-start gap-3 py-3 cursor-pointer group"
                          >
                            <button
                              className={`p-1.5 rounded-md border shrink-0 transition-colors mt-0.5 ${
                                isDone
                                  ? 'bg-brand-blue border-brand-blue text-white'
                                  : 'border-gray-300 dark:border-gray-700 hover:border-brand-blue'
                              }`}
                            >
                              <CheckSquare className={`w-3.5 h-3.5 ${isDone ? 'opacity-100' : 'opacity-0'}`} />
                            </button>
                            <span className={`text-xs transition-colors font-sans ${
                              isDone 
                                ? 'line-through text-gray-400 dark:text-gray-500' 
                                : 'text-gray-700 dark:text-gray-300 group-hover:text-brand-blue'
                            }`}>
                              {text}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[11px] text-gray-400">
                      <span>
                        {language === 'id' ? 'Centang semua untuk menuntaskan praktek' : 'Check all to finalize physical training'}
                      </span>
                      <span className="font-mono text-brand-orange font-bold">
                        Progress: {
                          Object.keys(practiceCompleted).filter(k => k.startsWith(selectedSubjectId) && practiceCompleted[k]).length
                        } / {currentSubject.practicalStepsId.length}
                      </span>
                    </div>
                  </div>
                )}

                {/* 3. CERTIFICATION QUIZ PANEL */}
                {activeSubTab === 'quiz' && (
                  <div className="space-y-6 animate-fadeIn" id="quiz-panel">
                    <h4 className="text-xs font-bold font-mono text-purple-600 dark:text-purple-400 uppercase tracking-wider flex items-center gap-1">
                      <HelpCircle className="w-4 h-4" />
                      {language === 'id' ? 'Evaluasi Pemahaman Teori & Diagnostik TKR' : 'Automotive Diagnostics & Theory Quiz'}
                    </h4>

                    {currentSubject.quizQuestions.map((q, qIdx) => {
                      const selectedOptionIdx = quizAnswers[q.id];
                      return (
                        <div key={q.id} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/40 text-left space-y-3">
                          <span className="text-[10px] font-mono font-bold text-gray-400">
                            QUESTION {qIdx + 1} OF {currentSubject.quizQuestions.length}
                          </span>
                          <h5 className="text-xs font-bold text-gray-900 dark:text-white">
                            {language === 'id' ? q.questionId : q.questionEn}
                          </h5>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            {q.optionsId.map((opt, optIdx) => {
                              const text = language === 'id' ? opt : q.optionsEn[optIdx];
                              const isSelected = selectedOptionIdx === optIdx;
                              let btnClass = 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300';
                              
                              if (isSelected) {
                                btnClass = 'border-brand-blue bg-brand-blue/10 text-brand-blue font-bold dark:border-brand-blue';
                              }

                              if (quizSubmitted) {
                                if (optIdx === q.correctAnswerIndex) {
                                  btnClass = 'border-green-500 bg-green-500/15 text-green-700 dark:text-green-400 font-bold';
                                } else if (isSelected && optIdx !== q.correctAnswerIndex) {
                                  btnClass = 'border-red-500 bg-red-500/15 text-red-700 dark:text-red-400';
                                }
                              }

                              return (
                                <button
                                  key={optIdx}
                                  disabled={quizSubmitted}
                                  onClick={() => selectOption(q.id, optIdx)}
                                  className={`p-2.5 rounded-lg border text-xs text-left transition-all ${btnClass}`}
                                >
                                  {text}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}

                    {/* Quiz Controls */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100 dark:border-gray-800 pt-4">
                      {quizScore !== null ? (
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            quizScore === 100 
                              ? 'bg-green-100 text-green-800 dark:bg-green-950/50 dark:text-green-400' 
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950/50 dark:text-yellow-400'
                          }`}>
                            {language === 'id' ? `Skor Anda: ${quizScore}%` : `Your Score: ${quizScore}%`}
                          </span>
                          {quizScore === 100 ? (
                            <span className="text-[10px] text-green-600 font-bold font-mono">
                              {dict.correctAnswer} (+150 XP!)
                            </span>
                          ) : (
                            <button
                              onClick={() => {
                                setQuizAnswers({});
                                setQuizSubmitted(false);
                                setQuizScore(null);
                              }}
                              className="text-[10px] text-brand-orange font-bold hover:underline"
                            >
                              {language === 'id' ? 'Coba Lagi' : 'Retry'}
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-400">
                          {language === 'id' ? 'Selesaikan semua soal sebelum mengirim jawaban' : 'Finish all questions before submitting'}
                        </span>
                      )}

                      {!quizSubmitted && (
                        <button
                          onClick={handleQuizSubmit}
                          disabled={Object.keys(quizAnswers).length < currentSubject.quizQuestions.length}
                          className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-brand-orange hover:bg-neon-orange disabled:opacity-50 shadow-md cursor-pointer"
                          id="btn-submit-quiz"
                        >
                          {dict.submitQuiz}
                        </button>
                      )}
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>

          {/* Right Block: Global Leaderboard & Unlocked Badges Cabinet */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* 1. Global Leaderboard Widget */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 shadow-sm text-left">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-brand-orange animate-bounce" />
                {dict.leaderboardTitle}
              </h3>

              <div className="space-y-3">
                {currentLeaderboard.map((user) => {
                  let badgeBg = 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300';
                  if (user.rank === 1) badgeBg = 'bg-yellow-100 text-yellow-800 border border-yellow-200';
                  if (user.rank === 2) badgeBg = 'bg-gray-200 text-gray-800 border border-gray-300';
                  if (user.rank === 3) badgeBg = 'bg-amber-100 text-amber-800 border border-amber-200';

                  return (
                    <div
                      key={user.id}
                      className={`flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                        user.isCurrentUser
                          ? 'border-brand-orange bg-brand-orange/5 dark:bg-brand-orange/15 shadow-sm'
                          : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-800/30'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {/* Rank Badge */}
                        <span className={`w-5 h-5 rounded-md text-[10px] font-mono font-bold flex items-center justify-center ${badgeBg}`}>
                          {user.rank}
                        </span>

                        <img
                          src={user.avatarUrl}
                          alt={user.name}
                          className="w-8 h-8 rounded-lg object-cover"
                          referrerPolicy="no-referrer"
                        />

                        <div>
                          <div className={`text-xs font-bold ${user.isCurrentUser ? 'text-brand-orange' : 'text-gray-900 dark:text-white'}`}>
                            {user.name}
                          </div>
                          <div className="text-[9px] font-mono text-gray-400 dark:text-gray-500">
                            {user.badgesCount} {language === 'id' ? 'Lencana' : 'Badges'}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-mono font-black text-gray-900 dark:text-white">
                          {user.points}
                        </span>
                        <span className="text-[9px] text-gray-400 font-mono block">XP</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Student Badges Cabinet */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 shadow-sm text-left">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-brand-blue" />
                  {language === 'id' ? 'Lemari Lencana Prestasi' : 'Achievement Badges'}
                </h3>
                <span className="text-[10px] font-mono font-bold text-gray-400">
                  {studentProgress.badges.length} / {BADGES_DATABASE.length}
                </span>
              </div>

              {/* Badges Grid */}
              <div className="grid grid-cols-3 gap-3">
                {BADGES_DATABASE.map((badge) => {
                  const unlocked = studentProgress.badges.find(b => b.id === badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`p-3 rounded-xl border text-center relative group transition-all ${
                        unlocked
                          ? 'border-green-200 bg-green-500/5 text-gray-900 dark:text-white'
                          : 'border-gray-100 dark:border-gray-850 bg-gray-50 dark:bg-gray-950/40 text-gray-300 dark:text-gray-600 opacity-60'
                      }`}
                    >
                      {/* Tooltip on hover */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-2 rounded bg-gray-950 text-white text-[9px] text-left rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 shadow-xl leading-relaxed">
                        <span className="font-bold text-brand-orange block mb-0.5">
                          {language === 'id' ? badge.nameId : badge.nameEn}
                        </span>
                        {language === 'id' ? badge.descriptionId : badge.descriptionEn}
                        {unlocked && (
                          <span className="text-[8px] font-mono text-green-400 block mt-1 font-bold">
                            Unlocked: {unlocked.unlockedAt}
                          </span>
                        )}
                      </div>

                      <div className="text-2xl mb-1 filter drop-shadow">
                        {badge.icon}
                      </div>
                      
                      <div className="text-[9px] font-bold tracking-tight line-clamp-1">
                        {language === 'id' ? badge.nameId : badge.nameEn}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
