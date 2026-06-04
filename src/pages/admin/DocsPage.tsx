import React, { useState } from 'react';
import PortalLayout from '../../components/PortalLayout';
import { 
  BookOpen, 
  Search, 
  HelpCircle, 
  ShieldCheck, 
  UserCheck, 
  GraduationCap, 
  CreditCard, 
  Layers, 
  Settings2, 
  ArrowRight, 
  Clock, 
  Key, 
  Sparkles,
  ChevronDown,
  Info
} from 'lucide-react';

interface DocSection {
  id: string;
  title: string;
  category: 'general' | 'academic' | 'membership' | 'cms';
  icon: React.ComponentType<any>;
  description: string;
  steps: string[];
  tips?: string;
}

export default function DocsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'general' | 'academic' | 'membership' | 'cms'>('all');
  const [expandedSection, setExpandedSection] = useState<string | null>('introduction');

  const docSections: DocSection[] = [
    {
      id: 'credentials',
      title: 'Akun Demo & Kredensial Pengujian',
      category: 'general',
      icon: Key,
      description: 'LMS ini disebarkan dengan data seed bawaan untuk memudahkan pengujian semua fitur multi-role.',
      steps: [
        'Super Admin / Administrator: Email "admin@example.com", Password "password123". Memiliki hak penuh atas konfigurasi sistem dan keuangan.',
        'Teacher / Pengajar: Email "teacher@example.com", Password "password123". Mengelola absensi harian dan jadwal kelas pengajaran.',
        'Siswa (Profil Lengkap): Email "kinanti@example.com", Password "password123". Telah terdaftar pada paket TOEFL Regular.',
        'Siswa (Baru / Onboarding): Email "galuh@example.com", Password "password123". Memerlukan pemenuhan profil terlebih dahulu.'
      ],
      tips: 'Anda dapat menggunakan panel pengisi otomatis di halaman login untuk beralih role dengan cepat dan instan.'
    },
    {
      id: 'profile_onboarding',
      title: 'Alur Onboarding & Kemajuan Profil',
      category: 'general',
      icon: UserCheck,
      description: 'Siswa baru yang baru mendaftar diwajibkan menyelesaikan empat kategori profil wajib sebelum dapat melakukan aktivitas akademik.',
      steps: [
        'Langkah 1: Siswa masuk pertama kali dan dialihkan ke Multi-Step Profile Wizard.',
        'Langkah 2: Melengkapi data pribadi (identitas umum, jenis kelamin, foto profil bawaan).',
        'Langkah 3: Melengkapi penunjang akademis (asal institusi, level bahasa Inggris saat ini).',
        'Langkah 4: Melengkapi informasi wali / orang tua untuk kebutuhan pemantauan & billing keuangan.',
        'Langkah 5: Memasukkan data alamat lokasi tempat tinggal yang valid.',
        'Langkah 6: Persentase profile otomatis naik ke 100% dan membuka akses Dashboard Utama.'
      ],
      tips: 'Super Admin dapat memantau status kemajuan profil masing-masing siswa secara detail melalui menu Users -> User Profiles.'
    },
    {
      id: 'academic_workflow',
      title: 'Manajemen Akademik (Program & Kelas)',
      category: 'academic',
      icon: GraduationCap,
      description: 'Menghubungkan klasifikasi program belajar utama dengan kelas belajar aktif berkapasitas terkendali.',
      steps: [
        'Pembuatan Program: Tentukan kode program (misal: PRG-TOEFL-001), deskripsi ringkas, spesifikasi silabus, dan durasi.',
        'Pembuatan Kelas: Alokasikan nama kelas pengajaran, kaitkan dengan salah satu program aktif.',
        'Instruktur & Kuota: Tunjuk pengajar aktif dan tetapkan kapasitas maksimum siswa (misal: 25 murid).',
        'Sistem akan otomatis menghitung kelebihan kuota secara real-time untuk mencegah pendaftaran melebihi limit.'
      ]
    },
    {
      id: 'cascading_payments',
      title: 'Pembayaran Instan Cascading System',
      category: 'membership',
      icon: CreditCard,
      description: 'Mekanisme transaksi otomatis yang menghemat waktu operasional dan mencegah kesalahan penginputan.',
      steps: [
        'Pendaftaran Kelas: Siswa atau pihak admin mendaftarkan siswa ke program & paket tertentu (Status: PENDING).',
        'Pembuatan Invoice: Sistem mengeluarkan tagihan pembayaran dengan kode acak dan metode transfer.',
        'Pembayaran Diterima: Admin menerima bukti pembayaran dan mengubah status pembayaran menjadi "PAID".',
        'Cascading Effect Tingkat 1: Status pendaftaran Program (Enrollment) otomatis berubah dari PENDING menjadi ACTIVE.',
        'Cascading Effect Tingkat 2: Sistem otomatis menerbitkan dan mengaktifkan dokumen Subscription (Langganan) aktif bagi akun murid.',
        'Hasil Akhir: Siswa kini berhak masuk ke kelas belajar tanpa tindakan manual terpisah dari admin.'
      ],
      tips: 'Fitur cascading ini dapat dilacak kebenaran transaksinya melalui log aktivitas di halaman pembayaran.'
    },
    {
      id: 'dynamic_cms',
      title: 'Manajemen Konten Landing Page (CMS)',
      category: 'cms',
      icon: Layers,
      description: 'Memperbarui informasi situs publik secara instan tanpa perlu repot mengubah baris kode sumber frontend.',
      steps: [
        'Articles: Kelola blog, berita terbaru, atau pengumuman resmi instansi sekolah.',
        'Gallery: Unggah jepretan foto dokumentasi aktivitas belajar siswa di kelas.',
        'Testimonials: Simpan ulasan positif nyata dari alumni peserta didik yang sukses.',
        'FAQs: Jawab pertanyaan-pertanyaan umum dari calon peserta baru untuk memotong jalur inquiry.',
        'Status Draft/Published: Simpan rilis rancangan dalam mode DRAFT sebelum siap diterbitkan ke mata umum.'
      ]
    },
    {
      id: 'system_settings',
      title: 'Pengaturan Global & Mode Pemeliharaan',
      category: 'general',
      icon: Settings2,
      description: 'Menjaga performa situs dan memperbarui parameter umum lembaga.',
      steps: [
        'Platform Name: Mengubah judul aplikasi utama yang tampil di bagian atas dan bilah tab browser.',
        'Contact Email: Menyesuaikan jalur korespondensi tiket bantuan siswa.',
        'Maintenance Mode: Jika diaktifkan, ini memberi tahu tim bahwa pemeliharaan server database sedang berlangsung.',
        'Registration Toggle: Menutup atau membuka pintu pendaftaran mandiri bagi calon siswa baru.'
      ]
    }
  ];

  const filteredSections = docSections.filter(section => {
    const matchesSearch = 
      section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      section.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      section.steps.some(step => step.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || section.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <PortalLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-md">
          {/* Decorative Vector */}
          <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-12 translate-y-12">
            <BookOpen size={280} />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-xs font-bold text-indigo-300">
            <Sparkles size={12} /> Sistem Panduan Operasional
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-3 text-slate-100">
            Pusat Bantuan &amp; Dokumentasi
          </h1>
          <p className="text-sm text-slate-300 max-w-xl mt-2 leading-relaxed">
            Selamat datang di pusat panduan operasional backend English Learning Ecosystem. 
            Ikuti instruksi di bawah ini untuk mempelajari fungsionalitas sistem kami secara menyeluruh.
          </p>
        </div>

        {/* Filter and Search Bar Control */}
        <div className="bg-white p-4 rounded-xl border border-gray-300 shadow-sm flex flex-col md:flex-row items-center gap-3">
          <div className="relative w-full md:flex-1">
            <Search className="absolute inset-y-0 left-3 my-auto h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari topik panduan atau kata kunci..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg text-gray-950 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto shrink-0 pb-1 md:pb-0">
            {[
              { id: 'all', label: 'Semua Kategori' },
              { id: 'general', label: 'Umum & Profil' },
              { id: 'academic', label: 'Akademis' },
              { id: 'membership', label: 'Transaksi' },
              { id: 'cms', label: 'CMS Landing' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-tight whitespace-nowrap transition cursor-pointer ${
                  selectedCategory === cat.id 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Introduction Accordion */}
        <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-4 flex gap-4">
          <Info className="text-amber-600 shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-amber-900">
            <span className="font-extrabold block mb-0.5">Catatan Penting Pengoperasian</span>
            <p className="leading-relaxed text-amber-800">
              Sistem backend ini menggunakan database SQLite yang sangat cepat dan terisolasi untuk mengamankan data cache lokal Anda. 
              Gunakan kredensial yang disiapkan di bawah untuk mensimulasikan berbagai macam skenario interaksi sistem.
            </p>
          </div>
        </div>

        {/* Documentation Items */}
        <div className="space-y-3">
          {filteredSections.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-500">
              <HelpCircle className="mx-auto text-gray-300 mb-2" size={32} />
              <p className="font-semibold text-sm">Topik tidak ditemukan</p>
              <p className="text-xs text-gray-400 mt-1">Coba gunakan kata kunci pencarian yang lain.</p>
            </div>
          ) : (
            filteredSections.map((section) => {
              const IconComp = section.icon;
              const isExpanded = expandedSection === section.id;

              return (
                <div 
                  key={section.id} 
                  className={`bg-white rounded-xl border border-gray-300 shadow-sm transition overflow-hidden ${
                    isExpanded ? 'ring-1 ring-indigo-500 border-indigo-500' : 'hover:border-gray-400'
                  }`}
                >
                  <button
                    onClick={() => setExpandedSection(isExpanded ? null : section.id)}
                    className="w-full flex items-center justify-between p-5 text-left transition"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-2.5 rounded-lg ${isExpanded ? 'bg-indigo-50 text-indigo-700' : 'bg-gray-150 text-gray-500'}`}>
                        <IconComp size={20} />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-indigo-600">
                          {section.category === 'general' ? 'Informasi Umum' : 
                           section.category === 'academic' ? 'Sistem Akademik' : 
                           section.category === 'membership' ? 'Modul Keuangan' : 'CMS Pengaturan Webs'}
                        </span>
                        <h3 className="text-sm font-bold text-gray-950 mt-0.5 leading-tight">{section.title}</h3>
                      </div>
                    </div>
                    <ChevronDown 
                      size={18} 
                      className={`text-gray-400 transition-transform duration-300 ${isExpanded ? 'transform rotate-180 text-indigo-600' : ''}`} 
                    />
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-5 border-t border-gray-100 pt-4 bg-slate-50/50">
                      <p className="text-xs font-semibold text-gray-600 leading-relaxed max-w-2xl mb-4">
                        {section.description}
                      </p>

                      <div className="space-y-2">
                        <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
                          Petunjuk Langkah Demi Langkah
                        </span>
                        <ol className="space-y-2.5">
                          {section.steps.map((step, idx) => (
                            <li key={idx} className="flex gap-2.5 text-xs text-gray-800 leading-relaxed items-start">
                              <span className="h-4.5 w-4.5 rounded bg-indigo-100 text-indigo-700 font-bold font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {section.tips && (
                        <div className="mt-4 p-3 rounded-lg bg-indigo-50/50 border border-indigo-100 flex items-start gap-2">
                          <ShieldCheck size={16} className="text-indigo-600 shrink-0 mt-0.5" />
                          <p className="text-[11px] font-bold text-indigo-900 leading-normal">
                            <span className="font-extrabold">Tips Pengembang:</span> {section.tips}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Feedback Section */}
        <div className="bg-white p-5 rounded-xl border border-gray-300 shadow-sm text-center">
          <p className="text-xs font-bold text-gray-500">
            Butuh bantuan teknis lebih lanjut terkait instalasi atau kode?
          </p>
          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-xs font-extrabold text-indigo-600">
            <span>Hubungi administrator pusat di</span>
            <span className="underline select-all text-indigo-700">admin@ecosystem-english.com</span>
          </div>
        </div>

      </div>
    </PortalLayout>
  );
}
