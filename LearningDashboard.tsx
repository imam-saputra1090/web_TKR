/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StudentActivity {
  id: string;
  titleId: string;
  titleEn: string;
  descriptionId: string;
  descriptionEn: string;
  date: string;
  category: 'kegiatan' | 'prestasi' | 'workshop';
  imageUrl: string;
  likes: number;
}

export interface Testimonial {
  id: string;
  name: string;
  classYear: string;
  occupationId: string;
  occupationEn: string;
  textId: string;
  textEn: string;
  avatarUrl: string;
}

export interface TkrSubject {
  id: string; // matches one of the 5 main menus
  titleId: string;
  titleEn: string;
  icon: string; // name of lucide-react icon
  descriptionId: string;
  descriptionEn: string;
  theoryId: string;
  theoryEn: string;
  practicalStepsId: string[];
  practicalStepsEn: string[];
  quizQuestions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  questionId: string;
  questionEn: string;
  optionsId: string[];
  optionsEn: string[];
  correctAnswerIndex: number;
}

export interface StudentProgress {
  completedSubjectIds: string[];
  quizHighscores: Record<string, number>; // subjectId -> score
  points: number;
  badges: Badge[];
  dailyStreak: number;
  lastStudyDate: string; // YYYY-MM-DD
}

export interface Badge {
  id: string;
  nameId: string;
  nameEn: string;
  descriptionId: string;
  descriptionEn: string;
  icon: string; // emoji or lucide icon name
  unlockedAt: string;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  points: number;
  badgesCount: number;
  rank: number;
  avatarUrl: string;
  isCurrentUser?: boolean;
}

export interface CalendarEvent {
  id: string;
  titleId: string;
  titleEn: string;
  date: string; // YYYY-MM-DD
  category: 'academic' | 'workshop' | 'exhibition' | 'exam';
  locationId: string;
  locationEn: string;
}

export interface OnlineRegistration {
  id: string;
  fullName: string;
  nisn: string;
  email: string;
  phone: string;
  originSchool: string;
  address: string;
  parentName: string;
  tkrFocus: 'mesin' | 'sasis' | 'kelistrikan' | 'otomasi';
  status: 'Pending' | 'Approved' | 'Rejected';
  registeredAt: string;
}

export interface TkrUser {
  username: string;
  password?: string;
  role: 'admin' | 'siswa';
  fullName: string;
  className: string;
  points: number;
}

export interface TkrModul {
  id: string;
  title: string;
  description: string;
  category: string;
  link: string;
}

export interface TkrTugas {
  id: string;
  title: string;
  deadline: string;
  status: 'Selesai' | 'Belum Selesai';
  score: number;
  username: string;
}

export interface TkrNilai {
  username: string;
  subject: string;
  quizScore: number;
  assignmentScore: number;
  examScore: number;
  totalScore: number;
}

export interface TkrKehadiran {
  date: string;
  status: 'Hadir' | 'Sakit' | 'Izin' | 'Alfa';
  notes: string;
  username: string;
}

export interface PushNotification {
  id: string;
  titleId: string;
  titleEn: string;
  messageId: string;
  messageEn: string;
  timestamp: string;
  isRead: boolean;
  type: 'info' | 'warning' | 'achievement';
}

export type Language = 'id' | 'en';
