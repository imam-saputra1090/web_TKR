/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StudentActivity, Testimonial, TkrSubject, CalendarEvent, LeaderboardUser } from '../types';

export const INITIAL_ACTIVITIES: StudentActivity[] = [
  {
    id: 'act-1',
    titleId: 'Praktek Overhaul Mesin Avanza EFI',
    titleEn: 'Avanza EFI Engine Overhaul Practice',
    descriptionId: 'Siswa kelas XI TKR melakukan pembongkaran, pengukuran, dan perakitan kembali mesin Toyota 1.3L EFI untuk menguji ketepatan torsi dan timing belt.',
    descriptionEn: 'Class XI TKR students performed disassembly, measurement, and reassembly of a Toyota 1.3L EFI engine to test torque accuracy and timing belt placement.',
    date: '2026-07-10',
    category: 'workshop',
    imageUrl: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
    likes: 42
  },
  {
    id: 'act-2',
    titleId: 'Juara 1 Lomba Kompetensi Siswa (LKS) Otomotif Tingkat Provinsi',
    titleEn: '1st Place in Provincial Student Competency Competition (LKS) Automotive',
    descriptionId: 'Prestasi gemilang ditorehkan oleh Muhammad Rian, siswa kelas XII TKR, yang berhasil merebut medali emas dalam kompetensi Automobile Technology tingkat Jawa Timur.',
    descriptionEn: 'An outstanding achievement by Muhammad Rian, class XII TKR student, who successfully won the gold medal in the Automobile Technology competition of East Java province.',
    date: '2026-06-25',
    category: 'prestasi',
    imageUrl: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=800&q=80',
    likes: 89
  },
  {
    id: 'act-3',
    titleId: 'Kunjungan Industri & Magang di PT Toyota Astra Motor',
    titleEn: 'Industrial Visit & Internship at PT Toyota Astra Motor',
    descriptionId: 'Program link-and-match SMK Amal Bakti memfasilitasi 20 siswa TKR terbaik untuk melakukan magang industri bersertifikat di PT Toyota Astra Motor selama 6 bulan.',
    descriptionEn: 'The SMK Amal Bakti link-and-match program facilitated 20 top TKR students to conduct a certified 6-month industrial internship at PT Toyota Astra Motor.',
    date: '2026-07-01',
    category: 'kegiatan',
    imageUrl: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=80',
    likes: 56
  },
  {
    id: 'act-4',
    titleId: 'Penerapan Scanner Engine Launch X431 Pro Terbaru',
    titleEn: 'Implementation of the Latest Launch X431 Pro OBD Scanner',
    descriptionId: 'SMK Amal Bakti mendatangkan modul diagnostic scanner tercanggih untuk mendukung pembelajaran pemecahan masalah (troubleshooting) sistem kelistrikan & ECU mobil modern.',
    descriptionEn: 'SMK Amal Bakti acquired the state-of-the-art diagnostic scanner module to support troubleshooting lessons for modern car electrical & ECU systems.',
    date: '2026-07-14',
    category: 'workshop',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    likes: 31
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'IQBAL AHMAD MUSTAQIM',
    classYear: 'Alumni 2024',
    occupationId: 'Service Advisor di Toyota Auto2000 Rajabasa',
    occupationEn: 'Service Advisor at Toyota Auto2000 Rajabasa',
    textId: 'Pembelajaran TKR di SMK Amal Bakti Jatimulyo sangat sinkron dengan standar industri modern. Kurikulum yang diterapkan membantu saya beradaptasi cepat saat penempatan kerja.',
    textEn: 'TKR learning at SMK Amal Bakti Jatimulyo is highly synchronized with modern industry standards. The curriculum implemented helped me adapt quickly during job placement.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'test-2',
    name: 'DANU RAMADHAN',
    classYear: 'Alumni 2022',
    occupationId: 'Owner "Ramadhan Auto Service"',
    occupationEn: 'Owner of "Ramadhan Auto Service"',
    textId: 'Berkat bekal praktis dan pelajaran kewirausahaan (PKK) otomotif dari para guru TKR, saya berhasil membuka usaha bengkel mobil sendiri yang sekarang menjadi salah satu rujukan lokal.',
    textEn: 'Thanks to the practical foundation and automotive entrepreneurship (PKK) lessons from TKR teachers, I successfully opened my own auto workshop which has now become a local reference.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  }
];

export const LEADERBOARD_INITIAL: LeaderboardUser[] = [
  { id: 'lead-1', name: 'Muhammad Rian', points: 1550, badgesCount: 6, rank: 1, avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80' },
  { id: 'lead-2', name: 'Siti Rahmawati', points: 1420, badgesCount: 5, rank: 2, avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { id: 'lead-3', name: 'Fajar Nugraha', points: 1290, badgesCount: 4, rank: 3, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
  { id: 'lead-4', name: 'Andika Wijaya (You)', points: 450, badgesCount: 2, rank: 4, avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80', isCurrentUser: true },
  { id: 'lead-5', name: 'Rahmat Hidayat', points: 380, badgesCount: 1, rank: 5, avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80' }
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-1',
    titleId: 'Uji Kompetensi Keahlian (UKK) Mandiri TKR',
    titleEn: 'Independent Automotive Competency Assessment (UKK)',
    date: '2026-07-20',
    category: 'exam',
    locationId: 'Workshop TKR Bengkel Utama',
    locationEn: 'TKR Main Workshop Garage'
  },
  {
    id: 'cal-2',
    titleId: 'Pelatihan Tuning ECU & Scanner Diagnostik Bersama Toyota',
    titleEn: 'ECU Tuning & Scanner Diagnostics Training with Toyota',
    date: '2026-08-05',
    category: 'workshop',
    locationId: 'Ruang Teori & Lab Komputer TKR',
    locationEn: 'TKR Computer Lab & Theory Room'
  },
  {
    id: 'cal-3',
    titleId: 'Pameran Karya Inovasi Mobil Listrik SMK Amal Bakti',
    titleEn: 'Electric Vehicle Innovation Exhibition of SMK Amal Bakti',
    date: '2026-08-18',
    category: 'exhibition',
    locationId: 'Halaman Utama Sekolah',
    locationEn: 'School Main Courtyard'
  },
  {
    id: 'cal-4',
    titleId: 'Kunjungan Tim Asesor Sertifikasi Industri Daihatsu',
    titleEn: 'Industrial Certification Assessment Team Visit from Daihatsu',
    date: '2026-09-02',
    category: 'academic',
    locationId: 'Gedung Jurusan TKR',
    locationEn: 'TKR Department Building'
  }
];

export const TKR_SUBJECTS: TkrSubject[] = [
  {
    id: 'pmkr',
    titleId: 'PMKR (Mesin Kendaraan)',
    titleEn: 'PMKR (Engine Maintenance)',
    icon: 'Wrench',
    descriptionId: 'Pemeliharaan Mesin Kendaraan Ringan mencakup sistem bahan bakar (karburator & injeksi), sistem pelumasan, sistem pendinginan, dan tune-up mesin.',
    descriptionEn: 'Light Vehicle Engine Maintenance covers fuel systems (carburetor & injection), lubricating systems, cooling systems, and general engine tune-up.',
    theoryId: 'Sistem EFI (Electronic Fuel Injection) mengatur pasokan bahan bakar secara elektrik berdasarkan sensor udara (MAP), sensor suhu (ECT), dan posisi throttle (TPS) untuk mencapai pembakaran stoikiometrik yang sempurna (14.7:1). Komponen utama meliputi ECU, Fuel Pump, Injector, Pressure Regulator, dan Ignition Coil.',
    theoryEn: 'The EFI (Electronic Fuel Injection) system regulates fuel delivery electronically based on air sensor (MAP), coolant temp sensor (ECT), and throttle position (TPS) to achieve perfect stoichiometric combustion (14.7:1). Main components include the ECU, Fuel Pump, Injector, Pressure Regulator, and Ignition Coil.',
    practicalStepsId: [
      'Siapkan kunci socket set, kunci ring, obeng, feeler gauge, dan multimeter.',
      'Lakukan pelepasan busi dan ukur celah elektroda busi (standar: 0.8 - 1.1 mm).',
      'Lakukan penyetelan celah katup/klep pada posisi Top Kompresi 1.',
      'Gunakan compression tester untuk memeriksa tekanan kompresi silinder mesin.',
      'Hubungkan OBD Scanner Launch X431 ke port DLC mobil dan periksa data arus sistem EFI.'
    ],
    practicalStepsEn: [
      'Prepare socket wrench set, box wrenches, screwdrivers, feeler gauge, and a multimeter.',
      'Remove spark plugs and measure the spark gap (standard: 0.8 - 1.1 mm).',
      'Adjust the engine valve clearance at Top Compression 1 position.',
      'Use a compression tester to measure engine cylinder compression pressure.',
      'Connect OBD Scanner Launch X431 to the vehicle DLC port and analyze the EFI live data stream.'
    ],
    quizQuestions: [
      {
        id: 'q-pmkr-1',
        questionId: 'Berapakah rasio campuran bahan bakar dan udara (Stoikiometri) yang ideal pada mesin bensin?',
        questionEn: 'What is the ideal fuel-to-air stoichiometric ratio for a gasoline engine?',
        optionsId: ['12.1 : 1', '14.7 : 1', '15.2 : 1', '10.5 : 1'],
        optionsEn: ['12.1 : 1', '14.7 : 1', '15.2 : 1', '10.5 : 1'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-pmkr-2',
        questionId: 'Sensor yang berfungsi menyensor volume udara masuk berdasarkan tekanan di dalam manifold adalah...',
        questionEn: 'The sensor that functions to detect the intake air volume based on pressure inside the manifold is...',
        optionsId: ['TPS (Throttle Position Sensor)', 'CKP (Crankshaft Position Sensor)', 'MAP (Manifold Absolute Pressure Sensor)', 'ECT (Engine Coolant Temperature)'],
        optionsEn: ['TPS (Throttle Position Sensor)', 'CKP (Crankshaft Position Sensor)', 'MAP (Manifold Absolute Pressure Sensor)', 'ECT (Engine Coolant Temperature)'],
        correctAnswerIndex: 2
      }
    ]
  },
  {
    id: 'pstkr',
    titleId: 'PSTKR (Sasis & Pemindah)',
    titleEn: 'PSTKR (Chassis & Transmission)',
    icon: 'Disc',
    descriptionId: 'Sistem sasis meliputi sistem rem (tromol, cakram, ABS), kemudi, suspensi, kopling, transmisi manual/otomatis, dan gardan.',
    descriptionEn: 'Chassis and drive power systems cover braking systems (drum, disc, ABS), steering, suspension, clutch, manual/automatic transmission, and differential.',
    theoryId: 'Sistem rem hidrolik bekerja berdasarkan Hukum Pascal, di mana tekanan yang diberikan pada cairan dalam ruangan tertutup akan diteruskan ke segala arah dengan sama besar. Komponen rem cakram meliputi Master Silinder, Selang rem, Kaliper, Pad Rem, dan Rotor/Cakram.',
    theoryEn: 'The hydraulic brake system operates on Pascals Law, stating that pressure applied to a fluid in a closed system is transmitted equally in all directions. Disc brake parts include Master Cylinder, Brake lines, Caliper, Brake pads, and Rotor/Disc.',
    practicalStepsId: [
      'Dongkrak mobil lalu pasangkan jack stand untuk keamanan.',
      'Buka baut roda dan lepaskan roda kendaraan.',
      'Gunakan kunci pas untuk melepas baut pengunci caliper rem.',
      'Lepaskan pad rem lama, ukur ketebalan pad rem (minimum batas aman: 2 mm).',
      'Gunakan caliper piston tool untuk menekan piston caliper kembali ke posisi awal.',
      'Pasangkan pad rem baru, lumasi pin sliding caliper dengan minyak rem/grease suhu tinggi.'
    ],
    practicalStepsEn: [
      'Jack up the vehicle and place secure jack stands for safety.',
      'Loosen and remove the wheel lug nuts and remove the wheel.',
      'Use a wrench to remove the brake caliper locking bolt.',
      'Remove the old brake pads and measure thickness (minimum safe limit: 2 mm).',
      'Use a caliper piston compressor tool to push the piston back.',
      'Install the new brake pads and grease the sliding caliper pins using high-temp grease.'
    ],
    quizQuestions: [
      {
        id: 'q-pstkr-1',
        questionId: 'Hukum fisika dasar yang digunakan pada prinsip kerja rem hidrolik adalah...',
        questionEn: 'The fundamental physics law used in hydraulic brake operations is...',
        optionsId: ['Hukum Newton', 'Hukum Ohm', 'Hukum Pascal', 'Hukum Archimedes'],
        optionsEn: ['Newtons Law', 'Ohms Law', 'Pascals Law', 'Archimedes Law'],
        correctAnswerIndex: 2
      },
      {
        id: 'q-pstkr-2',
        questionId: 'Komponen yang berfungsi membagi putaran roda kiri dan kanan saat kendaraan membelok adalah...',
        questionEn: 'The component that functions to split the rotation of left and right wheels during a turn is...',
        optionsId: ['Kopling (Clutch)', 'Gardan / Diferensial', 'Transmisi', 'Poros Propeler (Propeller Shaft)'],
        optionsEn: ['Clutch', 'Differential / Gardan', 'Transmission', 'Propeller Shaft'],
        correctAnswerIndex: 1
      }
    ]
  },
  {
    id: 'pkkr',
    titleId: 'PKKR (Kelistrikan)',
    titleEn: 'PKKR (Vehicle Electricals)',
    icon: 'Zap',
    descriptionId: 'Sistem kelistrikan mobil mencakup sistem pengapian, sistem pengisian (alternator), motor starter, sistem penerangan, dan AC mobil.',
    descriptionEn: 'Car electrical systems include ignition systems, charging systems (alternator), starter motor, lighting network, and car air conditioning.',
    theoryId: 'Sistem Pengisian baterai (Charging System) berfungsi memproduksi energi listrik untuk menyuplai seluruh kelistrikan mobil sekaligus mengisi ulang daya aki saat mesin hidup. Komponen utamanya adalah Alternator dan IC Regulator yang membatasi tegangan output maksimal 13.8 - 14.8 Volt.',
    theoryEn: 'The Charging System functions to generate electric power to supply all electrical consumers in the car and recharge the battery while the engine is running. Its main component is the Alternator and IC Regulator which limits peak output voltage to 13.8 - 14.8 Volts.',
    practicalStepsId: [
      'Pastikan kunci kontak dalam kondisi OFF.',
      'Gunakan digital multimeter untuk mengukur tegangan aki statis (ideal: 12.4 - 12.8V).',
      'Nyalakan mesin mobil pada putaran stasioner (idle).',
      'Ukur tegangan pada kutub aki saat mesin hidup (tegangan pengisian alternator: 13.5 - 14.5V).',
      'Jika tegangan di atas 15V, tandanya IC Regulator mengalami overcharge dan harus diganti.'
    ],
    practicalStepsEn: [
      'Ensure the ignition switch is turned OFF.',
      'Use a digital multimeter to measure static battery voltage (ideal: 12.4 - 12.8V).',
      'Start the engine and let it run at normal idle speed.',
      'Measure voltage across the battery terminals with engine running (charging voltage should be 13.5 - 14.5V).',
      'If voltage exceeds 15V, the IC Regulator is overcharging and must be replaced immediately.'
    ],
    quizQuestions: [
      {
        id: 'q-pkkr-1',
        questionId: 'Berapakah rentang tegangan pengisian alternator yang normal pada mobil bertegangan sistem 12 Volt?',
        questionEn: 'What is the normal charging system voltage range for a standard 12V car electrical system?',
        optionsId: ['11.0 - 12.0 Volt', '12.0 - 13.0 Volt', '13.5 - 14.5 Volt', '15.5 - 16.5 Volt'],
        optionsEn: ['11.0 - 12.0 Volts', '12.0 - 13.0 Volts', '13.5 - 14.5 Volts', '15.5 - 16.5 Volts'],
        correctAnswerIndex: 2
      },
      {
        id: 'q-pkkr-2',
        questionId: 'Komponen alternator yang berfungsi menyearahkan arus AC menjadi arus DC adalah...',
        questionEn: 'The alternator component responsible for rectifying AC current into DC current is...',
        optionsId: ['Rotor Coil', 'Stator Coil', 'Diode / Rectifier', 'Sikat Arang (Carbon Brush)'],
        optionsEn: ['Rotor Coil', 'Stator Coil', 'Diode / Rectifier', 'Carbon Brush'],
        correctAnswerIndex: 2
      }
    ]
  },
  {
    id: 'ototronik',
    titleId: 'Ototronik (Sistem Kontrol)',
    titleEn: 'Ototronik (Control Technology)',
    icon: 'Cpu',
    descriptionId: 'Pembelajaran teknologi elektronik modern seperti sistem ABS, Airbag, EPS (Electric Power Steering), Immobilizer, dan mobil listrik (EV).',
    descriptionEn: 'Learning modern electronic technologies such as ABS, Airbag systems, EPS (Electric Power Steering), Immobilizer anti-theft, and Electric Vehicles (EV).',
    theoryId: 'Sistem Electric Power Steering (EPS) menggantikan pompa hidrolik konvensional dengan motor listrik DC yang dipasang pada steering column atau steering rack. EPS mengonsumsi daya listrik hanya ketika kemudi diputar, meningkatkan efisiensi bahan bakar secara signifikan.',
    theoryEn: 'The Electric Power Steering (EPS) system replaces conventional hydraulic pumps with a DC electric motor mounted on the steering column or rack. EPS consumes power only when the steering wheel is turned, enhancing overall vehicle fuel efficiency.',
    practicalStepsId: [
      'Nyalakan kunci kontak ON, periksa apakah lampu indikator EPS menyala dan padam beberapa detik kemudian.',
      'Hubungkan Scanner Diagnostic OBD2 dan masuk ke menu Electronic Power Steering.',
      'Periksa apakah ada DTC (Diagnostic Trouble Codes) yang aktif.',
      'Gunakan data live stream untuk melihat nilai sensor sudut kemudi (Steering Angle Sensor) dan sensor torsi (Torque Sensor).',
      'Lakukan kalibrasi sensor sudut kemudi jika diperlukan setelah perbaikan sasis.'
    ],
    practicalStepsEn: [
      'Turn ignition ON, observe if the EPS dashboard indicator lights up and then switches off after a few seconds.',
      'Connect the OBD2 Diagnostic Scanner and select Electronic Power Steering from the system list.',
      'Read and check for any active DTCs (Diagnostic Trouble Codes).',
      'Monitor live data stream to inspect Steering Angle Sensor and Torque Sensor response values.',
      'Calibrate the Steering Angle Sensor if required after chassis alignment.'
    ],
    quizQuestions: [
      {
        id: 'q-oto-1',
        questionId: 'Manakah sensor di EPS yang berfungsi mengukur besarnya gaya putar yang diberikan oleh pengemudi pada roda kemudi?',
        questionEn: 'Which EPS sensor measures the amount of rotational force applied by the driver to the steering wheel?',
        optionsId: ['Steering Angle Sensor', 'Torque Sensor', 'Wheel Speed Sensor', 'Yaw Rate Sensor'],
        optionsEn: ['Steering Angle Sensor', 'Torque Sensor', 'Wheel Speed Sensor', 'Yaw Rate Sensor'],
        correctAnswerIndex: 1
      }
    ]
  },
  {
    id: 'pkk',
    titleId: 'KIK (Kreativitas, Inovasi, dan Kewirausahaan)',
    titleEn: 'KIK (Creativity, Innovation, and Entrepreneurship)',
    icon: 'TrendingUp',
    descriptionId: 'Mengajarkan manajemen bisnis bengkel, pembuatan aksesoris custom mobil, jasa detailing, restorasi bodi, dan digital marketing otomotif.',
    descriptionEn: 'Teaching auto repair shop business management, custom automotive accessory manufacturing, detailing services, body restoration, and digital auto marketing.',
    theoryId: 'Manajemen bengkel yang sukses berpusat pada perputaran inventori yang cepat, efisiensi kerja mekanik, serta kepuasan pelanggan jangka panjang. Pembuatan Standar Operasional Prosedur (SOP) pengerjaan unit menjamin kualitas kerja yang konsisten.',
    theoryEn: 'Successful workshop management centers on fast inventory turns, mechanic work efficiency, and long-term customer satisfaction. Implementing Standard Operating Procedures (SOP) guarantees consistent service quality.',
    practicalStepsId: [
      'Buatlah Service Advisor Sheet untuk mencatat data awal keluhan pelanggan.',
      'Hitung Break-Even Point (BEP) operasional jasa bengkel bulanan.',
      'Lakukan pembuatan media promosi digital berupa portofolio jasa detailing mobil.',
      'Susun rencana desain layout bengkel TKR mandiri yang aman dan efisien sesuai standar K3.'
    ],
    practicalStepsEn: [
      'Create a Service Advisor Sheet to record initial customer vehicle complaints.',
      'Calculate the monthly operational Break-Even Point (BEP) for repair shop services.',
      'Design high-quality digital marketing social posts showcasing professional car detailing results.',
      'Draw a safe, efficient layout plan for an independent auto garage adhering to HSE standards.'
    ],
    quizQuestions: [
      {
        id: 'q-pkk-1',
        questionId: 'Buku catatan kerja awal yang diisi saat mobil pelanggan pertama kali masuk ke dalam bengkel disebut...',
        questionEn: 'The initial documentation log filled when a customer car first enters the workshop is called...',
        optionsId: ['Invoice', 'Work Order / Surat Perintah Kerja (SPK)', 'Service Advisor Sheet / Kartu Keluhan', 'Buku Kas Besar'],
        optionsEn: ['Invoice', 'Work Order (SPK)', 'Service Advisor Sheet / Complaint Card', 'Ledger Book'],
        correctAnswerIndex: 2
      }
    ]
  }
];

export const DICTIONARY = {
  id: {
    title: 'TKR SMK Amal Bakti Jatimulyo',
    subtitle: 'Membentuk Teknisi Otomotif Masa Depan yang Cerdas, Kreatif, dan Berkarakter Industri',
    navHome: 'Beranda',
    navDashboard: 'Portal Siswa',
    navRegister: 'Daftar Daring',
    navAdmin: 'Admin Panel',
    navCalendar: 'Kalender Akademik',
    language: 'Bahasa',
    searchPlaceholder: 'Cari modul, prestasi, atau kegiatan TKR...',
    darkMode: 'Mode Gelap',
    lightMode: 'Mode Terang',
    activities: 'Kegiatan & Prestasi',
    testimonials: 'Testimoni Alumni',
    contactTitle: 'Hubungi Kami',
    address: 'JL. Panembahan Senopati, Margo Lestari, Jatimulyo, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365',
    quickStats: 'Statistik Jurusan',
    alumniSuccess: 'Alumni Sukses',
    totalStudents: 'Siswa Aktif',
    partnerIndustries: 'Mitra Industri',
    applyNow: 'Daftar Sekarang',
    registeredTitle: 'Formulir Pendaftaran Siswa Baru TKR',
    registeredSuccess: 'Pendaftaran Berhasil Disimpan!',
    unlockedBadge: 'Lencana Baru Dibuka!',
    syncOffline: 'Sinkronisasi Luring',
    offlineStatus: 'Sistem Sinkron Luring',
    dailyReminder: 'Pengingat Belajar Harian',
    leaderboardTitle: 'Peringkat Belajar TKR Global',
    totalPoints: 'Total Poin',
    completedModules: 'Modul Selesai',
    theoryTab: 'Teori Dasar',
    practiceTab: 'Langkah Kerja Praktek',
    quizTab: 'Kuis Sertifikasi',
    submitQuiz: 'Kirim Jawaban Kuis',
    correctAnswer: 'Jawaban Benar!',
    wrongAnswer: 'Jawaban Salah. Coba lagi!',
    adminPanel: 'Panel Manajemen Konten Admin',
    activityManage: 'Kelola Kegiatan',
    registrationManage: 'Kelola Pendaftaran',
    addActivity: 'Tambah Kegiatan Baru',
    newNotif: 'Kirim Notifikasi Push',
    registerStatusApproved: 'Diterima',
    registerStatusRejected: 'Ditolak',
    registerStatusPending: 'Menunggu',
    actionApprove: 'Setujui',
    actionReject: 'Tolak',
    registeredStudents: 'Siswa Terdaftar',
    pointsEarned: 'Poin Belajar Anda',
    dailyStreak: 'Beruntun Harian',
    notifTitle: 'Pusat Notifikasi',
    clearAll: 'Bersihkan Semua',
    noNotif: 'Tidak ada notifikasi baru.',
    searchResult: 'Hasil pencarian untuk',
    emptyResult: 'Tidak ada hasil yang cocok dengan pencarian Anda.',
    pioneerLabel: 'Spesialisasi Pembelajaran:',
    pioneerMesin: 'Pemeliharaan Mesin Kendaraan Ringan (PMKR)',
    pioneerSasis: 'Pemeliharaan Sasis & Pemindah Tenaga (PSTKR)',
    pioneerKelistrikan: 'Pemeliharaan Kelistrikan Kendaraan Ringan (PKKR)',
    pioneerOtotronik: 'Sistem Pengaman & Kontrol Elektronik (Ototronik)',
    pioneerPkk: 'Kreativitas, Inovasi, dan Kewirausahaan (KIK)'
  },
  en: {
    title: 'TKR SMK Amal Bakti Jatimulyo',
    subtitle: 'Shaping Smart, Creative Automotive Technicians of the Future with Industrial Standards',
    navHome: 'Home',
    navDashboard: 'Student Portal',
    navRegister: 'Online Admission',
    navAdmin: 'Admin Panel',
    navCalendar: 'Academic Calendar',
    language: 'Language',
    searchPlaceholder: 'Search TKR modules, achievements, or events...',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    activities: 'Activities & Achievements',
    testimonials: 'Alumni Testimonials',
    contactTitle: 'Contact Us',
    address: 'JL. Panembahan Senopati, Margo Lestari, Jatimulyo, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365',
    quickStats: 'Department Stats',
    alumniSuccess: 'Successful Alumni',
    totalStudents: 'Active Students',
    partnerIndustries: 'Industry Partners',
    applyNow: 'Apply Now',
    registeredTitle: 'New Student Online Registration Form',
    registeredSuccess: 'Registration Saved Successfully!',
    unlockedBadge: 'New Badge Unlocked!',
    syncOffline: 'Offline Sync',
    offlineStatus: 'Offline System Synced',
    dailyReminder: 'Daily Study Reminder',
    leaderboardTitle: 'Global TKR Study Leaderboard',
    totalPoints: 'Total Points',
    completedModules: 'Completed Modules',
    theoryTab: 'Core Theory',
    practiceTab: 'Practical Steps',
    quizTab: 'Certification Quiz',
    submitQuiz: 'Submit Quiz Answers',
    correctAnswer: 'Correct Answer!',
    wrongAnswer: 'Wrong Answer. Try again!',
    adminPanel: 'Admin Content Management Panel',
    activityManage: 'Manage Activities',
    registrationManage: 'Manage Registrations',
    addActivity: 'Add New Activity',
    newNotif: 'Push Broadcast Notification',
    registerStatusApproved: 'Approved',
    registerStatusRejected: 'Rejected',
    registerStatusPending: 'Pending',
    actionApprove: 'Approve',
    actionReject: 'Reject',
    registeredStudents: 'Registered Students',
    pointsEarned: 'Your Study Points',
    dailyStreak: 'Daily Streak',
    notifTitle: 'Notification Center',
    clearAll: 'Clear All',
    noNotif: 'No new notifications.',
    searchResult: 'Search results for',
    emptyResult: 'No results matched your search term.',
    pioneerLabel: 'Learning Specialties:',
    pioneerMesin: 'Light Vehicle Engine Maintenance (PMKR)',
    pioneerSasis: 'Chassis & Power Transmission Maintenance (PSTKR)',
    pioneerKelistrikan: 'Light Vehicle Electrical Maintenance (PKKR)',
    pioneerOtotronik: 'Security & Electronic Control Systems (Ototronik)',
    pioneerPkk: 'Creativity, Innovation, and Entrepreneurship (KIK)'
  }
};
