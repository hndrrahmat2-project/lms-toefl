import React, { useState, useEffect } from 'react';
import { 
    BookOpen, 
    Sparkles, 
    Clock, 
    Coins, 
    ChevronRight, 
    Award, 
    CheckCircle, 
    ArrowRight, 
    X,
    FolderCheck,
    HelpCircle,
    User,
    Calendar,
    LogOut
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Program {
    id: number;
    program_code: string;
    title: string;
    slug: string;
    category: string;
    description_short: string;
    description_full: string;
    duration: string;
    duration_unit: string;
    thumbnail: string | null;
    banner: string | null;
    price_reference: number;
    status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
    created_at: string;
    updated_at: string;
}

export default function DashboardPage() {
    const navigate = useNavigate();
    const [publishedPrograms, setPublishedPrograms] = useState<Program[]>([]);
    const [loading, setLoading] = useState(true);
    const [userProfile, setUserProfile] = useState<any>(null);
    const [activeDetail, setActiveDetail] = useState<Program | null>(null);
    const [branding, setBranding] = useState({
        name: 'English Learning Ecosystem Platform',
        tagline: 'Mastering English, Empowering Futures'
    });

    useEffect(() => {
        // Authenticate student profile
        const token = localStorage.getItem('token');
        
        if (!token) {
            navigate('/login');
            return;
        }

        fetch('/api/profile', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(res => {
            if (res.ok) return res.json();
            throw new Error('Unauthorized');
        })
        .then(setUserProfile)
        .catch(err => {
            console.error("Student dashboard auth load failed:", err);
            // If profile fetch fails (e.g. invalid/expired token), clear it and redirect
            localStorage.removeItem('token');
            navigate('/login');
        });

        // Fetch dynamic branding configuration
        fetch('/api/settings')
            .then(res => res.json())
            .then(data => {
                if (data.success && data.data) {
                    setBranding({
                        name: data.data.platform_name || data.data.org_name || 'English Learning Ecosystem Platform',
                        tagline: data.data.org_tagline || 'Mastering English, Empowering Futures'
                    });
                }
            })
            .catch(err => console.error("Error loading branding in student dashboard:", err));

        // Fetch dynamic programs list (PULLS PUBLISHED PROGRAMS ONLY FOR STUDENTS)
        fetch('/api/programs')
            .then(res => res.json())
            .then((data: Program[]) => {
                // strict blueprint rule: only display status === 'PUBLISHED'
                const publishedOnly = data.filter(p => p.status === 'PUBLISHED');
                setPublishedPrograms(publishedOnly);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load catalog offerings:", err);
                setLoading(false);
            });
    }, []);

    // Format Rupiah
    const formatIDR = (num: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
            {/* Elegant Header Block */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-12 px-8 shadow-md border-b border-indigo-900 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-indigo-500/30 tracking-widest scale-95 origin-left">
                                {branding.name}
                            </span>
                            <span className="text-[10px] bg-slate-500/20 text-slate-300 font-bold uppercase px-2.5 py-0.5 rounded-full border border-slate-500/30 tracking-widest scale-95 origin-left">
                                Student Zone
                            </span>
                        </div>
                        <h1 className="text-3xl font-black tracking-tight text-white leading-none">
                            Welcome Back, {userProfile?.user?.full_name || 'Pelajar Hebat'}!
                        </h1>
                        <p className="text-slate-300 text-xs mt-2 max-w-xl font-medium leading-relaxed">
                            Akses katalog program pendidikan, kurikulum bersertifikasi kualitas, dan kelola pengalaman belajarmu dalam satu portal akademik terpadu.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-950/40 p-4 rounded-xl border border-white/10 backdrop-blur-xs shrink-0">
                        <div className="text-right">
                            <p className="text-xs font-extrabold text-white">{userProfile?.user?.full_name || 'Loading...'}</p>
                            <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider mt-0.5">
                                {userProfile?.user?.role ? userProfile.user.role.replace('ROLE_', '') : 'STUDENT'}
                            </p>
                        </div>
                        <button 
                            onClick={handleLogout}
                            className="bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 text-xs px-3 py-1.5 rounded-md border border-red-500/30 font-bold transition flex items-center gap-1"
                        >
                            <LogOut size={13} /> Keluar
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-8 mt-10">
                {/* Internal Warning / Info Segment */}
                {userProfile?.user && userProfile.user.role !== 'ROLE_STUDENT' && (
                    <div className="mb-8 p-4 bg-indigo-50 rounded-xl border border-indigo-200 text-indigo-950 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                            <Sparkles className="text-indigo-600" size={18} />
                            <span>Anda masuk dengan peran staf akademik <strong>({userProfile.user.role})</strong>. Untuk mengakses dashboard admin lengkap, klik tombol pintasan berikut.</span>
                        </div>
                        <button 
                            onClick={() => navigate('/app/dashboard')}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3.5 py-1.5 rounded-lg transition shrink-0"
                        >
                            Kembali ke Control Panel Admin
                        </button>
                    </div>
                )}

                {/* Main Offerings Section Heading */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-extrabold text-slate-950 tracking-tight flex items-center gap-2">
                            <Award className="text-indigo-600" size={22} /> Explorer Academic Catalog
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                            Pilihlah salah satu tawaran produk akademik resmi lembaga kami. Pelajari rincian materi sebelum pendaftaran.
                        </p>
                    </div>
                    <span className="text-[11px] font-bold text-slate-400 font-mono">
                        {publishedPrograms.length} Produk Ditawarkan
                    </span>
                </div>

                {loading ? (
                    <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl shadow-xs">
                        <div className="animate-spin inline-block h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full mb-3"></div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sinkronisasi catalog akademik terbaru...</p>
                    </div>
                ) : publishedPrograms.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-xl mx-auto shadow-xs">
                        <BookOpen className="text-slate-300 mx-auto mb-3" size={48} />
                        <h3 className="text-slate-800 font-bold">Katalog kosong atau sedang dalam pemeliharaan</h3>
                        <p className="text-xs text-slate-400 mt-2">Tidak ada kurikulum program berstatus <strong>PUBLISHED</strong> saat ini. Pembaharuan berkala sedang dilakukan oleh admin tim akademik.</p>
                    </div>
                ) : (
                    /* The dynamic published catalog grid (strictly no hardcoded programs allowed) */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {publishedPrograms.map(prog => (
                            <div 
                                key={prog.id} 
                                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
                            >
                                <div>
                                    {/* Thumbnail layout */}
                                    <div className="relative h-44 bg-slate-900 border-b border-slate-100 overflow-hidden">
                                        {prog.thumbnail ? (
                                            <img 
                                                src={prog.thumbnail} 
                                                alt={prog.title} 
                                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                                referrerPolicy="no-referrer"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center">
                                                <BookOpen className="text-white opacity-20" size={50} />
                                            </div>
                                        )}
                                        <div className="absolute top-3 left-3 bg-white/90 text-indigo-950 text-[10px] font-black px-2.5 py-0.5 rounded-md shadow-xs uppercase tracking-wider backdrop-blur-xs">
                                            {prog.category}
                                        </div>
                                    </div>

                                    {/* Info Block */}
                                    <div className="p-5">
                                        <div className="text-[10px] font-bold text-slate-400 font-mono tracking-wider">{prog.program_code}</div>
                                        <h3 className="text-base font-extrabold text-slate-900 mt-1 leading-snug">{prog.title}</h3>
                                        <p className="text-[11px] text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                                            {prog.description_short || 'Pelajari landasan bahasa Inggris terstandarisasi untuk menunjang performa akademis Anda.'}
                                        </p>
                                    </div>
                                </div>

                                {/* Footer Indicators */}
                                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-indigo-700">
                                        <Clock size={12} className="text-indigo-600 shrink-0" />
                                        <span>{prog.duration} {prog.duration_unit}</span>
                                    </div>
                                    
                                    <button 
                                        onClick={() => setActiveDetail(prog)}
                                        className="inline-flex items-center gap-1 text-[11px] font-extrabold text-indigo-600 hover:text-indigo-800 transition"
                                    >
                                        Selengkapnya <ArrowRight size={12} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* View Program details modal for students */}
            {activeDetail && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden max-w-xl w-full">
                        {/* Banner picture */}
                        <div className="relative h-44 bg-indigo-950">
                            {activeDetail.banner ? (
                                <img 
                                    src={activeDetail.banner} 
                                    alt={activeDetail.title} 
                                    className="w-full h-full object-cover" 
                                    referrerPolicy="no-referrer"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-r from-indigo-700 to-slate-900 flex items-center justify-center">
                                    <BookOpen className="text-white/20" size={60} />
                                </div>
                            )}

                            <button 
                                onClick={() => setActiveDetail(null)}
                                className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 rounded-full p-1.5 text-white transition"
                            >
                                <X size={16} />
                            </button>

                            <div className="absolute bottom-4 left-5">
                                <span className="inline-block bg-indigo-600 text-white text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full mb-1">
                                    {activeDetail.category}
                                </span>
                                <h3 className="text-lg font-extrabold text-white tracking-tight">{activeDetail.title}</h3>
                            </div>
                        </div>

                        {/* Specs Grid */}
                        <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50/50">
                            <div className="p-3.5 text-center border-r border-slate-100">
                                <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider block">Program Code</span>
                                <span className="text-xs font-extrabold text-slate-800 font-mono block mt-0.5">{activeDetail.program_code}</span>
                            </div>
                            <div className="p-3.5 text-center">
                                <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider block">Estimasi Durasi</span>
                                <span className="text-xs font-extrabold text-slate-800 mt-0.5 block">{activeDetail.duration} {activeDetail.duration_unit}</span>
                            </div>
                        </div>

                        {/* Text descriptions */}
                        <div className="p-6 space-y-4 max-h-80 overflow-y-auto">
                            <div>
                                <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wide block mb-1">Ringkasan Program</span>
                                <p className="text-xs font-semibold text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                                    {activeDetail.description_short}
                                </p>
                            </div>

                            <div>
                                <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wide block mb-1">Deskripsi & Silabus Lengkap</span>
                                <p className="text-xs text-slate-600 leading-relaxed bg-white border border-slate-200 p-4 rounded-lg whitespace-pre-wrap">
                                    {activeDetail.description_full || "Detail detail kurikulum pendalaman akan dibagikan oleh tutor pengampu kelas."}
                                </p>
                            </div>
                        </div>

                        {/* Footer dismiss */}
                        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                            <button 
                                onClick={() => setActiveDetail(null)}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition"
                            >
                                Tutup Informasi Catalog
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
