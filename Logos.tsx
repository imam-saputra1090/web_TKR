/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ClipboardList, ShieldCheck, HelpCircle, ArrowRight, Save, UserCheck, Sparkles } from 'lucide-react';
import { OnlineRegistration, Language } from '../types';
import { DICTIONARY } from '../data/mockData';

interface RegistrationFormProps {
  language: Language;
  onRegisterSubmit: (formData: Omit<OnlineRegistration, 'id' | 'status' | 'registeredAt'>) => void;
  registrations: OnlineRegistration[];
}

export default function RegistrationForm({ language, onRegisterSubmit, registrations }: RegistrationFormProps) {
  const dict = DICTIONARY[language];
  
  // Local Form state
  const [fullName, setFullName] = useState('');
  const [nisn, setNisn] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [originSchool, setOriginSchool] = useState('');
  const [parentName, setParentName] = useState('');
  const [address, setAddress] = useState('');
  const [tkrFocus, setTkrFocus] = useState<'mesin' | 'sasis' | 'kelistrikan' | 'otomasi'>('mesin');
  
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Find if user already submitted
  const hasSubmitted = registrations.length > 0;
  const lastSubmission = registrations[registrations.length - 1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Field validation
    if (!fullName || !nisn || !email || !phone || !originSchool || !parentName || !address) {
      setValidationError(language === 'id' ? 'Semua kolom formulir wajib diisi!' : 'All form fields are required!');
      return;
    }

    if (nisn.length !== 10 || isNaN(Number(nisn))) {
      setValidationError(language === 'id' ? 'NISN harus berisi 10 digit angka!' : 'NISN must contain exactly 10 numeric digits!');
      return;
    }

    // Submit up to App state
    onRegisterSubmit({
      fullName,
      nisn,
      email,
      phone,
      originSchool,
      address,
      parentName,
      tkrFocus
    });

    setSubmitted(true);
    // clear form fields
    setFullName('');
    setNisn('');
    setEmail('');
    setPhone('');
    setOriginSchool('');
    setParentName('');
    setAddress('');
  };

  return (
    <div className="py-12 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner header info */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-brand-blue/10 text-brand-blue dark:bg-brand-blue/20 border border-brand-blue/30 mb-3">
            <ClipboardList className="w-3.5 h-3.5" />
            <span>PPDB Online TKR 2026/2027</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-sans text-gray-900 dark:text-white">
            {dict.registeredTitle}
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            {language === 'id'
              ? 'Mari gabung dengan keluarga besar Jurusan Teknik Kendaraan Ringan SMK Amal Bakti Jatimulyo. Isi formulir pendaftaran valid di bawah.'
              : 'Join the big family of Light Vehicle Automotive Engineering at SMK Amal Bakti Jatimulyo. Please complete the form with valid information.'
            }
          </p>
        </div>

        {/* Dynamic Submission Success Showcase */}
        {submitted ? (
          <div className="rounded-2xl border border-green-200 bg-green-500/5 p-8 text-center space-y-4 shadow-lg animate-fadeIn">
            <div className="mx-auto w-12 h-12 rounded-full bg-green-100 dark:bg-green-950/50 text-green-600 flex items-center justify-center">
              <UserCheck className="w-6 h-6 animate-bounce" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {dict.registeredSuccess}
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
              {language === 'id'
                ? 'Data formulir Anda telah tersimpan dengan aman ke server PPDB SMK Amal Bakti Jatimulyo. Silakan cek berkala status pendaftaran Anda di panel pendaftaran.'
                : 'Your form submission has been saved securely to the SMK Amal Bakti Jatimulyo PPDB server. Please monitor your registration status regularly.'
              }
            </p>
            <div className="pt-2">
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2 rounded-lg bg-brand-blue text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-blue/90 cursor-pointer"
              >
                {language === 'id' ? 'Kirim Pendaftaran Lain' : 'Submit Another Registration'}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Block: The Interactive registration Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-4 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-gray-50 dark:bg-gray-950 text-left">
              <h3 className="text-xs font-bold font-mono text-brand-orange uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 animate-pulse-glow" />
                {language === 'id' ? 'Formulir Calon Siswa Baru' : 'Student Candidate Admission'}
              </h3>

              {validationError && (
                <div className="p-3 rounded-lg border border-red-200 bg-red-500/10 text-red-700 dark:text-red-400 text-xs font-bold">
                  ⚠️ {validationError}
                </div>
              )}

              {/* Full name & NISN rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase">
                    {language === 'id' ? 'Nama Lengkap Calon Siswa' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Andika Wijaya"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                    id="input-fullname"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase">
                    NISN (Nomor Induk Siswa Nasional)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={10}
                    value={nisn}
                    onChange={(e) => setNisn(e.target.value)}
                    placeholder="e.g. 0081234567"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                    id="input-nisn"
                  />
                </div>
              </div>

              {/* Email & Phone rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase">
                    Email Aktif
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. candidate@gmail.com"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                    id="input-email"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase">
                    Nomor WhatsApp / Telp
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 081234567890"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                    id="input-phone"
                  />
                </div>
              </div>

              {/* Origin school & Parent Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase">
                    {language === 'id' ? 'Sekolah Asal (SMP / MTs)' : 'School of Origin'}
                  </label>
                  <input
                    type="text"
                    required
                    value={originSchool}
                    onChange={(e) => setOriginSchool(e.target.value)}
                    placeholder="e.g. SMPN 1 Jatimulyo"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                    id="input-origin-school"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-gray-400 uppercase">
                    {language === 'id' ? 'Nama Orang Tua / Wali' : 'Parent / Guardian Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Supriyadi"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                    id="input-parent-name"
                  />
                </div>
              </div>

              {/* Full Address */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-gray-400 uppercase">
                  {language === 'id' ? 'Alamat Rumah Lengkap' : 'Home Address'}
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Jl. Anggrek No. 12, Jatimulyo, Lampung Selatan"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all"
                  id="input-address"
                />
              </div>

              {/* TKR Focus Area Selection */}
              <div className="space-y-1 pt-1">
                <label className="text-[10px] font-mono font-bold text-gray-400 uppercase block mb-1">
                  {language === 'id' ? 'Minat Pembelajaran TKR Utama' : 'Automotive Major Focus'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['mesin', 'sasis', 'kelistrikan', 'otomasi'] as const).map((focus) => {
                    const label = focus === 'mesin' 
                      ? (language === 'id' ? 'PMKR (Mesin)' : 'PMKR (Engine)')
                      : focus === 'sasis'
                        ? (language === 'id' ? 'PSTKR (Sasis)' : 'PSTKR (Chassis)')
                        : focus === 'kelistrikan'
                          ? (language === 'id' ? 'PKKR (Listrik)' : 'PKKR (Electric)')
                          : (language === 'id' ? 'Ototronik' : 'Ototronik');
                    const isSelected = tkrFocus === focus;
                    return (
                      <button
                        key={focus}
                        type="button"
                        onClick={() => setTkrFocus(focus)}
                        className={`p-2 rounded-lg border text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-brand-blue border-brand-blue text-white shadow-sm'
                            : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Form submit footer */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-blue" />
                  {language === 'id' ? 'Data Aman Terenkripsi' : 'Secure Encrypted Data'}
                </span>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-orange hover:bg-neon-orange text-white text-xs font-bold tracking-wider uppercase shadow-md shadow-brand-orange/20 flex items-center gap-2 cursor-pointer"
                  id="btn-register-submit"
                >
                  <Save className="w-4 h-4" />
                  {language === 'id' ? 'Kirim Pendaftaran' : 'Submit Application'}
                </button>
              </div>

            </form>

            {/* Right Block: Live Submission Monitor Card */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Card tracking list of existing/simulated registrations */}
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 shadow-sm text-left">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4 text-brand-blue" />
                  {language === 'id' ? 'Status Berkas Pendaftaran Anda' : 'Your Registration Status'}
                </h3>

                {hasSubmitted ? (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-400">NISN:</span>
                        <span className="font-mono font-bold text-gray-800 dark:text-gray-200">{lastSubmission.nisn}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-400">Candidate:</span>
                        <span className="font-bold text-gray-800 dark:text-gray-200">{lastSubmission.fullName}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-400">Status:</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          lastSubmission.status === 'Approved'
                            ? 'bg-green-100 text-green-800 dark:bg-green-950/50 dark:text-green-400'
                            : lastSubmission.status === 'Rejected'
                              ? 'bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-400'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950/50 dark:text-yellow-400'
                        }`}>
                          {lastSubmission.status === 'Approved' 
                            ? dict.registerStatusApproved 
                            : lastSubmission.status === 'Rejected' 
                              ? dict.registerStatusRejected 
                              : dict.registerStatusPending
                          }
                        </span>
                      </div>
                    </div>

                    <p className="text-[10px] text-gray-500 leading-relaxed font-mono">
                      * {language === 'id'
                        ? 'Admin sekolah akan memverifikasi dokumen Anda dalam waktu 1x24 jam.'
                        : 'The school administrators will verify your document credentials within 1x24 hours.'
                      }
                    </p>
                  </div>
                ) : (
                  <div className="py-8 text-center text-gray-400 space-y-2">
                    <HelpCircle className="w-8 h-8 text-gray-300 mx-auto" />
                    <p className="text-xs">
                      {language === 'id' ? 'Belum ada pendaftaran yang terdeteksi.' : 'No active registrations found.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Information / Requirements Card */}
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 shadow-sm text-left">
                <h3 className="text-xs font-bold font-mono text-brand-orange uppercase tracking-wider mb-3">
                  {language === 'id' ? 'Syarat Pendaftaran Siswa' : 'Admission Requirements'}
                </h3>
                <ul className="text-[11px] text-gray-500 dark:text-gray-400 space-y-2 leading-relaxed">
                  <li>• Lulusan SMP/MTs/Sederajat tahun ajaran berjalan.</li>
                  <li>• Memiliki NISN terdaftar resmi di Kemendikbud.</li>
                  <li>• Surat Keterangan Sehat (tidak buta warna).</li>
                  <li>• Melampirkan fotokopi raport semester 1-5.</li>
                </ul>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
