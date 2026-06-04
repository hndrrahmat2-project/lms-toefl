import React, { useState, useEffect } from 'react';
import PortalLayout from '../../components/PortalLayout';
import { 
    Plus, 
    Search, 
    Filter, 
    Clock, 
    Coins, 
    Eye, 
    Edit2, 
    Trash2, 
    Camera, 
    Check, 
    X, 
    ArrowLeft, 
    BookOpen, 
    CheckCircle, 
    AlertCircle, 
    Calendar,
    ChevronRight,
    Sparkles,
    Trash,
    Image as ImageIcon
} from 'lucide-react';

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

const CATEGORIES = [
    'KIDS',
    'JUNIOR',
    'SENIOR',
    'GENERAL',
    'BUSINESS',
    'TOEFL',
    'CONVERSATION',
    'CUSTOM'
];

const STATUSES = ['DRAFT', 'PUBLISHED', 'ARCHIVED'];

export default function ProgramsPage() {
    // Basic States
    const [programs, setPrograms] = useState<Program[]>([]);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Filter & Search States
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [selectedDuration, setSelectedDuration] = useState('');

    // Multi-View Navigation States: 'LIST', 'CREATE', 'EDIT', 'VIEW'
    const [currentView, setCurrentView] = useState<'LIST' | 'CREATE' | 'EDIT' | 'VIEW'>('LIST');
    const [activeProgram, setActiveProgram] = useState<Program | null>(null);

    // Form inputs state
    const [formCode, setFormCode] = useState('');
    const [formTitle, setFormTitle] = useState('');
    const [formSlug, setFormSlug] = useState('');
    const [formCategory, setFormCategory] = useState('GENERAL');
    const [formShortDesc, setFormShortDesc] = useState('');
    const [formFullDesc, setFormFullDesc] = useState('');
    const [formDuration, setFormDuration] = useState('6');
    const [formDurationUnit, setFormDurationUnit] = useState('Months');
    const [formPrice, setFormPrice] = useState(1500000);
    const [formStatus, setFormStatus] = useState<'DRAFT' | 'PUBLISHED' | 'ARCHIVED'>('DRAFT');
    const [formThumbnail, setFormThumbnail] = useState<string | null>(null);
    const [formBanner, setFormBanner] = useState<string | null>(null);

    // Upload support
    const [uploadingThumb, setUploadingThumb] = useState(false);
    const [uploadingBanner, setUploadingBanner] = useState(false);

    // Initial Fetch
    const fetchPrograms = () => {
        setLoading(true);
        setErrorMessage('');
        
        let url = `/api/programs?search=${encodeURIComponent(searchTerm)}`;
        if (selectedCategory) url += `&category=${encodeURIComponent(selectedCategory)}`;
        if (selectedStatus) url += `&status=${encodeURIComponent(selectedStatus)}`;

        fetch(url)
            .then(res => {
                if (!res.ok) throw new Error("Gagal mengambil daftar program");
                return res.json();
            })
            .then(data => {
                // Client-side additional duration filtering
                let filtered = data;
                if (selectedDuration) {
                    filtered = data.filter((p: Program) => p.duration === selectedDuration);
                }
                setPrograms(filtered);
                setLoading(false);
            })
            .catch(err => {
                setErrorMessage(err.message || "Gagal menghubungkan ke data akademik.");
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchPrograms();
    }, [searchTerm, selectedCategory, selectedStatus, selectedDuration]);

    // Format Rupiah
    const formatIDR = (num: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
    };

    // Calculate dynamic dashboard stats
    const statsTotal = programs.length;
    const statsPublished = programs.filter(p => p.status === 'PUBLISHED').length;
    const statsDraft = programs.filter(p => p.status === 'DRAFT').length;
    const statsArchived = programs.filter(p => p.status === 'ARCHIVED').length;

    // Slug generation helper from title
    const handleTitleChange = (val: string) => {
        setFormTitle(val);
        const autoSlug = val
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
        setFormSlug(autoSlug);
    };

    // Initialize Edit Form
    const openEditForm = (prog: Program) => {
        setActiveProgram(prog);
        setFormCode(prog.program_code || '');
        setFormTitle(prog.title || '');
        setFormSlug(prog.slug || '');
        setFormCategory(prog.category || 'GENERAL');
        setFormShortDesc(prog.description_short || '');
        setFormFullDesc(prog.description_full || '');
        setFormDuration(prog.duration || '6');
        setFormDurationUnit(prog.duration_unit || 'Months');
        setFormPrice(prog.price_reference || 0);
        setFormStatus(prog.status || 'DRAFT');
        setFormThumbnail(prog.thumbnail || null);
        setFormBanner(prog.banner || null);
        
        setSuccessMessage('');
        setErrorMessage('');
        setCurrentView('EDIT');
    };

    // Initialize Create Form
    const openCreateForm = () => {
        setFormCode('');
        setFormTitle('');
        setFormSlug('');
        setFormCategory('GENERAL');
        setFormShortDesc('');
        setFormFullDesc('');
        setFormDuration('6');
        setFormDurationUnit('Months');
        setFormPrice(1500000);
        setFormStatus('DRAFT');
        setFormThumbnail(null);
        setFormBanner(null);

        setSuccessMessage('');
        setErrorMessage('');
        setCurrentView('CREATE');
    };

    // Handle Media base64 uploads
    const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>, prefix: 'thumb' | 'banner') => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            setErrorMessage("Ukuran file gambar tidak boleh melebihi 5MB.");
            return;
        }

        if (prefix === 'thumb') setUploadingThumb(true);
        else setUploadingBanner(true);

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const base64String = reader.result as string;
            
            fetch('/api/programs/media', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: base64String, prefix })
            })
            .then(res => {
                if (!res.ok) throw new Error("Gagal mengunggah file media.");
                return res.json();
            })
            .then(data => {
                if (prefix === 'thumb') {
                    setUploadingThumb(false);
                    if (data.success) {
                        setFormThumbnail(data.path);
                    } else {
                        setErrorMessage(data.error || "Gagal mengunggah thumbnail.");
                    }
                } else {
                    setUploadingBanner(false);
                    if (data.success) {
                        setFormBanner(data.path);
                    } else {
                        setErrorMessage(data.error || "Gagal mengunggah banner.");
                    }
                }
            })
            .catch(err => {
                if (prefix === 'thumb') setUploadingThumb(false);
                else setUploadingBanner(false);
                setErrorMessage(err.message || "Gagal mengunggah gambar.");
            });
        };
    };

    // Create Program Form Submit
    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrorMessage('');

        const payload = {
            program_code: formCode.trim().toUpperCase(),
            title: formTitle.trim(),
            slug: formSlug.trim() || formTitle.toLowerCase().replace(/\s+/g, '-'),
            category: formCategory,
            description_short: formShortDesc.trim(),
            description_full: formFullDesc.trim(),
            duration: formDuration.trim(),
            duration_unit: formDurationUnit,
            thumbnail: formThumbnail,
            banner: formBanner,
            price_reference: Number(formPrice),
            status: formStatus
        };

        fetch('/api/programs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => {
            if (!res.ok) return res.json().then(e => { throw new Error(e.error || "Gagal membuat program") });
            return res.json();
        })
        .then(data => {
            if (data.success) {
                setSuccessMessage("Program berhasil ditambahkan!");
                fetchPrograms();
                setCurrentView('LIST');
            } else {
                setErrorMessage(data.error || "Terjadi kesalahan sistem.");
            }
        })
        .catch(err => {
            setErrorMessage(err.message || "Gagal terhubung ke server.");
        });
    };

    // Edit Program Form Submit
    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!activeProgram) return;

        setSuccessMessage('');
        setErrorMessage('');

        const payload = {
            program_code: formCode.trim().toUpperCase(),
            title: formTitle.trim(),
            slug: formSlug.trim() || formTitle.toLowerCase().replace(/\s+/g, '-'),
            category: formCategory,
            description_short: formShortDesc.trim(),
            description_full: formFullDesc.trim(),
            duration: formDuration.trim(),
            duration_unit: formDurationUnit,
            thumbnail: formThumbnail,
            banner: formBanner,
            price_reference: Number(formPrice),
            status: formStatus
        };

        fetch(`/api/programs/${activeProgram.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => {
            if (!res.ok) return res.json().then(e => { throw new Error(e.error || "Gagal mengubah program") });
            return res.json();
        })
        .then(data => {
            if (data.success) {
                setSuccessMessage("Program berhasil diperbarui!");
                fetchPrograms();
                setCurrentView('LIST');
            } else {
                setErrorMessage(data.error || "Terjadi kesalahan sistem.");
            }
        })
        .catch(err => {
            setErrorMessage(err.message || "Gagal terhubung ke server.");
        });
    };

    // Delete/Archive call
    const handleDeleteProgram = (id: number, name: string) => {
        if (!confirm(`Apakah Anda yakin ingin menghapus program "${name}"? Tindakan ini akan mengarsipkan data program tersebut.`)) return;

        fetch(`/api/programs/${id}`, {
            method: 'DELETE'
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                setSuccessMessage("Program berhasil dihapus.");
                fetchPrograms();
            } else {
                setErrorMessage(data.error || "Gagal menghapus program.");
            }
        })
        .catch(() => {
            setErrorMessage("Gagal menghubungkan ke data registry.");
        });
    };

    return (
        <PortalLayout>
            {/* Header Block with Premium Label */}
            <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 uppercase tracking-widest rounded-full">
                            Phase D Module
                        </span>
                        <span className="text-[10px] font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 uppercase tracking-widest rounded-full">
                            Educational Products Catalog
                        </span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-gray-950 tracking-tight mt-1.5 flex items-center gap-2">
                        <BookOpen className="text-indigo-600" size={28} /> Program Management
                    </h1>
                    <p className="text-xs text-gray-500 mt-1">
                        Daftar produk kurikulum berstandar Institusi (Non-Moodle LMS assets) untuk landing page, subscription packages, dan pemetaan kelas.
                    </p>
                </div>
                
                {currentView === 'LIST' && (
                    <button 
                        onClick={openCreateForm}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 border border-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-indigo-700 transition"
                    >
                        <Plus size={16} /> Tambah Program Baru
                    </button>
                )}
            </div>

            {/* Alert Logs */}
            {successMessage && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg flex items-center gap-3 text-xs font-semibold">
                    <CheckCircle className="text-green-600 shrink-0" size={18} />
                    <span>{successMessage}</span>
                </div>
            )}

            {errorMessage && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg flex items-center gap-3 text-xs font-semibold">
                    <AlertCircle className="text-red-500 shrink-0" size={18} />
                    <span>{errorMessage}</span>
                </div>
            )}

            {/* DIRECTORY VIEW: LIST STATUS */}
            {currentView === 'LIST' && (
                <div className="space-y-6">
                    {/* Dashboard Widgets */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
                            <div>
                                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Total Programs</span>
                                <span className="text-2xl font-black text-gray-900 mt-1 block">{statsTotal}</span>
                            </div>
                            <div className="h-10 w-10 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-600 flex items-center justify-center">
                                <BookOpen size={20} />
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
                            <div>
                                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Published Programs</span>
                                <span className="text-2xl font-black text-green-700 mt-1 block">{statsPublished}</span>
                            </div>
                            <div className="h-10 w-10 bg-green-50 border border-green-100 rounded-lg text-green-600 flex items-center justify-center">
                                <CheckCircle size={20} />
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
                            <div>
                                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Draft Programs</span>
                                <span className="text-2xl font-black text-amber-700 mt-1 block">{statsDraft}</span>
                            </div>
                            <div className="h-10 w-10 bg-amber-50 border border-amber-100 rounded-lg text-amber-600 flex items-center justify-center">
                                <Clock size={20} />
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
                            <div>
                                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Archived Programs</span>
                                <span className="text-2xl font-black text-red-700 mt-1 block">{statsArchived}</span>
                            </div>
                            <div className="h-10 w-10 bg-red-50 border border-red-100 rounded-lg text-red-600 flex items-center justify-center">
                                <Trash2 size={20} />
                            </div>
                        </div>
                    </div>

                    {/* Filter and Search Action Rail */}
                    <div className="bg-white p-4 rounded-xl border border-gray-300 shadow-xs flex flex-col lg:flex-row lg:items-center gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="text" 
                                placeholder="Cari nama program or kode program..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="w-full text-xs font-medium pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {/* Category Filter */}
                            <div className="inline-flex items-center gap-1.5">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Category:</span>
                                <select 
                                    value={selectedCategory} 
                                    onChange={e => setSelectedCategory(e.target.value)} 
                                    className="text-xs font-semibold p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                                >
                                    <option value="">Semua Kategori</option>
                                    {CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Status Filter */}
                            <div className="inline-flex items-center gap-1.5">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status:</span>
                                <select 
                                    value={selectedStatus} 
                                    onChange={e => setSelectedStatus(e.target.value)} 
                                    className="text-xs font-semibold p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                                >
                                    <option value="">Semua Status</option>
                                    {STATUSES.map(st => (
                                        <option key={st} value={st}>{st}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Duration Client Filter */}
                            <div className="inline-flex items-center gap-1.5">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Duration (Months):</span>
                                <select 
                                    value={selectedDuration} 
                                    onChange={e => setSelectedDuration(e.target.value)} 
                                    className="text-xs font-semibold p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                                >
                                    <option value="">Semua Durasi</option>
                                    <option value="1">1 Month</option>
                                    <option value="3">3 Months</option>
                                    <option value="4">4 Months</option>
                                    <option value="6">6 Months</option>
                                    <option value="12">12 Months</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Directory Listing Table */}
                    <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="p-4 font-bold text-gray-500 uppercase tracking-wider">Thumbnail</th>
                                        <th className="p-4 font-bold text-gray-500 uppercase tracking-wider">Program Code</th>
                                        <th className="p-4 font-bold text-gray-500 uppercase tracking-wider">Title</th>
                                        <th className="p-4 font-bold text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="p-4 font-bold text-gray-500 uppercase tracking-wider">Duration</th>
                                        <th className="p-4 font-bold text-gray-500 uppercase tracking-wider">Reference Price</th>
                                        <th className="p-4 font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="p-4 font-bold text-gray-500 uppercase tracking-wider">Created At</th>
                                        <th className="p-4 font-bold text-gray-500 text-center uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {loading ? (
                                        <tr>
                                            <td colSpan={9} className="p-8 text-center text-gray-400 font-bold uppercase tracking-wider">
                                                Memuat program catalog data...
                                            </td>
                                        </tr>
                                    ) : programs.length === 0 ? (
                                        <tr>
                                            <td colSpan={9} className="p-12 text-center">
                                                <div className="max-w-md mx-auto py-4 flex flex-col items-center">
                                                    <BookOpen size={44} className="text-gray-300 mb-2" />
                                                    <p className="text-gray-900 font-bold">Tidak ada program ditemukan</p>
                                                    <p className="text-gray-400 mt-1 max-w-sm text-[11px]">Silakan sesuaikan filter pencarian atau tambahkan program baru menggunakan tombol di atas.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        programs.map((prog) => (
                                            <tr key={prog.id} className="hover:bg-gray-50 transition">
                                                <td className="p-4">
                                                    {prog.thumbnail ? (
                                                        <img 
                                                            src={prog.thumbnail} 
                                                            alt={prog.title} 
                                                            className="h-10 w-16 object-cover rounded border border-gray-200 shadow-2xs" 
                                                            referrerPolicy="no-referrer"
                                                        />
                                                    ) : (
                                                        <div className="h-10 w-16 rounded bg-gray-50 border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-[9px] font-extrabold uppercase py-1">
                                                            NO-IMAGE
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="p-4 font-bold text-gray-950 font-mono tracking-wider">{prog.program_code}</td>
                                                <td className="p-4 font-bold text-gray-900">
                                                    <div className="font-semibold text-gray-950 text-sm">{prog.title}</div>
                                                    <div className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">{prog.description_short}</div>
                                                </td>
                                                <td className="p-4">
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-50 text-blue-700 border border-blue-100 uppercase">
                                                        {prog.category}
                                                    </span>
                                                </td>
                                                <td className="p-4 font-semibold text-gray-700 flex items-center gap-1 mt-3">
                                                    <Clock size={12} className="text-gray-400" />
                                                    <span>{prog.duration} {prog.duration_unit}</span>
                                                </td>
                                                <td className="p-4 font-bold text-indigo-700">
                                                    {formatIDR(prog.price_reference || 0)}
                                                </td>
                                                <td className="p-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                                                        prog.status === 'PUBLISHED' ? 'bg-green-100 text-green-800 border-green-200' :
                                                        prog.status === 'ARCHIVED' ? 'bg-red-100 text-red-800 border-red-200' :
                                                        'bg-amber-100 text-amber-800 border-amber-200'
                                                    }`}>
                                                        {prog.status}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-gray-400 font-mono text-[10px]">
                                                    {new Date(prog.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="p-4 text-center">
                                                    <div className="flex items-center justify-center gap-1.5">
                                                        <button 
                                                            onClick={() => {
                                                                setActiveProgram(prog);
                                                                setCurrentView('VIEW');
                                                            }}
                                                            className="p-1.5 text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 border border-transparent hover:border-indigo-200 rounded transition"
                                                            title="View Detail"
                                                        >
                                                            <Eye size={14} />
                                                        </button>

                                                        <button 
                                                            onClick={() => openEditForm(prog)}
                                                            className="p-1.5 text-amber-600 hover:text-amber-800 hover:bg-amber-50 border border-transparent hover:border-amber-200 rounded transition"
                                                            title="Edit Program"
                                                        >
                                                            <Edit2 size={14} />
                                                        </button>

                                                        <button 
                                                            onClick={() => handleDeleteProgram(prog.id, prog.title)}
                                                            className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 border border-transparent hover:border-red-200 rounded transition"
                                                            title="Archive/Delete Program"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* CREATE VIEW / FORM COMPONENT */}
            {currentView === 'CREATE' && (
                <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden max-w-4xl">
                    <div className="bg-gray-50 border-b border-gray-200 p-5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={() => setCurrentView('LIST')} 
                                className="inline-flex items-center justify-center p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
                            >
                                <ArrowLeft size={16} />
                            </button>
                            <div>
                                <h2 className="text-base font-extrabold text-gray-950">Buat Program Baru</h2>
                                <p className="text-[11px] text-gray-400">Tambahkan kurikulum kurasi ke katalog pusat lembaga.</p>
                            </div>
                        </div>
                        <span className="text-[10px] font-extrabold text-indigo-600 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded uppercase tracking-wider">
                            Form Entry 100% Valid
                        </span>
                    </div>

                    <form onSubmit={handleCreateSubmit} className="p-6 space-y-6">
                        {/* Section 1: Core Identifiers */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Program Code *</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Contoh: PRG-KIDS-001"
                                    value={formCode}
                                    onChange={e => setFormCode(e.target.value.toUpperCase())}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5 text-left">Program Category *</label>
                                <select 
                                    value={formCategory} 
                                    onChange={e => setFormCategory(e.target.value)} 
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    {CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Program Title *</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Contoh: Kids English Level 1"
                                    value={formTitle}
                                    onChange={e => handleTitleChange(e.target.value)}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Slug URL * (Auto-Generated)</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="kids-english-level-1"
                                    value={formSlug}
                                    onChange={e => setFormSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        {/* Section 2: Financial and Timing Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Duration Value *</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Contoh: 6"
                                    value={formDuration}
                                    onChange={e => setFormDuration(e.target.value)}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Duration Unit *</label>
                                <select 
                                    value={formDurationUnit} 
                                    onChange={e => setFormDurationUnit(e.target.value)} 
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    <option value="Months">Months</option>
                                    <option value="Weeks">Weeks</option>
                                    <option value="Days">Days</option>
                                    <option value="Hours">Hours</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Reference Price (IDR Rupiah) *</label>
                                <input 
                                    type="number" 
                                    required
                                    placeholder="Contoh: 1500000"
                                    value={formPrice}
                                    onChange={e => setFormPrice(Number(e.target.value))}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        {/* Section 3: Media Upload with Live Preview */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-100 pt-6">
                            {/* Thumbnail */}
                            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                                <label className="block text-[10px] font-extrabold text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded uppercase tracking-wider mb-3">
                                    Program Thumbnail (Square / Card Ratio)
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        {formThumbnail ? (
                                            <img src={formThumbnail} alt="Thumbnail preview" className="h-16 w-24 object-cover rounded-md border border-gray-300 shadow-sm" />
                                        ) : (
                                            <div className="h-16 w-24 rounded bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-[10px] font-extrabold">
                                                📷 Preview
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <input 
                                            type="file" 
                                            accept="image/*" 
                                            onChange={e => handleMediaUpload(e, 'thumb')}
                                            disabled={uploadingThumb}
                                            className="text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[10px] file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                                        />
                                        {uploadingThumb && <span className="text-[10px] text-indigo-600 block mt-1 font-bold">Mengunggah...</span>}
                                        <span className="text-[9px] text-gray-400 block mt-1 leading-relaxed">Maks: 5MB. Direkomendasikan: JPG / PNG berasio 1:1 atau 3:2</span>
                                    </div>
                                </div>
                            </div>

                            {/* Banner */}
                            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                                <label className="block text-[10px] font-extrabold text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded uppercase tracking-wider mb-3">
                                    Program Banner (Landscape / Header Ratio)
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        {formBanner ? (
                                            <img src={formBanner} alt="Banner preview" className="h-16 w-24 object-cover rounded-md border border-gray-300 shadow-sm" />
                                        ) : (
                                            <div className="h-16 w-24 rounded bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-[10px] font-extrabold">
                                                📷 Preview
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <input 
                                            type="file" 
                                            accept="image/*" 
                                            onChange={e => handleMediaUpload(e, 'banner')}
                                            disabled={uploadingBanner}
                                            className="text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[10px] file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                                        />
                                        {uploadingBanner && <span className="text-[10px] text-indigo-600 block mt-1 font-bold">Mengunggah...</span>}
                                        <span className="text-[9px] text-gray-400 block mt-1 leading-relaxed">Maks: 5MB. Direkomendasikan: JPG / PNG resolusi tinggi</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section 4: Short and Full Descriptions */}
                        <div className="space-y-4 border-t border-gray-100 pt-6">
                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Short Description *</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Deskripsi singkat kurikulum dalam 1 kalimat (untuk card landing page)"
                                    value={formShortDesc}
                                    onChange={e => setFormShortDesc(e.target.value)}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Full Description (Markdown or Rich Text supports) *</label>
                                <textarea 
                                    required
                                    rows={5}
                                    placeholder="Tuliskan detail kurikulum selengkapnya, silabus, target, game plan, dsb..."
                                    value={formFullDesc}
                                    onChange={e => setFormFullDesc(e.target.value)}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                ></textarea>
                            </div>

                            {/* Status controls */}
                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Initial Publication Status *</label>
                                <div className="flex gap-4">
                                    {STATUSES.map(st => (
                                        <label key={st} className="flex items-center gap-2 cursor-pointer border border-gray-200 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition">
                                            <input 
                                                type="radio" 
                                                name="publication_status" 
                                                value={st} 
                                                checked={formStatus === st} 
                                                onChange={() => setFormStatus(st as any)}
                                                className="text-indigo-600 focus:ring-indigo-500 font-bold" 
                                            />
                                            <span className="text-xs font-bold text-gray-700">{st}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Submit Row */}
                        <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
                            <button 
                                type="button" 
                                onClick={() => setCurrentView('LIST')} 
                                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-700 font-bold text-xs rounded-lg transition"
                            >
                                Kembali ke Daftar
                            </button>
                            <button 
                                type="submit" 
                                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow-sm transition"
                            >
                                Buat Program Baru
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* EDIT VIEW / FORM COMPONENT */}
            {currentView === 'EDIT' && (
                <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden max-w-4xl">
                    <div className="bg-gray-50 border-b border-gray-200 p-5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={() => setCurrentView('LIST')} 
                                className="inline-flex items-center justify-center p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
                            >
                                <ArrowLeft size={16} />
                            </button>
                            <div>
                                <h2 className="text-base font-extrabold text-gray-950">Edit Program: {activeProgram?.title}</h2>
                                <p className="text-[11px] text-gray-400">Sunting parameter kurikulum, media, dan harga referensi program.</p>
                            </div>
                        </div>
                        <span className="text-[10px] font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded uppercase tracking-wider">
                            Live Customizer
                        </span>
                    </div>

                    <form onSubmit={handleEditSubmit} className="p-6 space-y-6">
                        {/* Section 1: Core Identifiers */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Program Code *</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Contoh: PRG-KIDS-001"
                                    value={formCode}
                                    onChange={e => setFormCode(e.target.value.toUpperCase())}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5 text-left">Program Category *</label>
                                <select 
                                    value={formCategory} 
                                    onChange={e => setFormCategory(e.target.value)} 
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    {CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Program Title *</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Contoh: Kids English Level 1"
                                    value={formTitle}
                                    onChange={e => handleTitleChange(e.target.value)}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Slug URL * (Auto-Generated)</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="kids-english-level-1"
                                    value={formSlug}
                                    onChange={e => setFormSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        {/* Section 2: Financial and Timing Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Duration Value *</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Contoh: 6"
                                    value={formDuration}
                                    onChange={e => setFormDuration(e.target.value)}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Duration Unit *</label>
                                <select 
                                    value={formDurationUnit} 
                                    onChange={e => setFormDurationUnit(e.target.value)} 
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    <option value="Months">Months</option>
                                    <option value="Weeks">Weeks</option>
                                    <option value="Days">Days</option>
                                    <option value="Hours">Hours</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Reference Price (IDR Rupiah) *</label>
                                <input 
                                    type="number" 
                                    required
                                    placeholder="Contoh: 1500000"
                                    value={formPrice}
                                    onChange={e => setFormPrice(Number(e.target.value))}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        {/* Section 3: Media Upload with Live Preview */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-100 pt-6">
                            {/* Thumbnail */}
                            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                                <label className="block text-[10px] font-extrabold text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded uppercase tracking-wider mb-3">
                                    Program Thumbnail (Square / Card Ratio)
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        {formThumbnail ? (
                                            <img src={formThumbnail} alt="Thumbnail preview" className="h-16 w-24 object-cover rounded-md border border-gray-300 shadow-sm" />
                                        ) : (
                                            <div className="h-16 w-24 rounded bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-[10px] font-extrabold">
                                                📷 Preview
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <input 
                                            type="file" 
                                            accept="image/*" 
                                            onChange={e => handleMediaUpload(e, 'thumb')}
                                            disabled={uploadingThumb}
                                            className="text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[10px] file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                                        />
                                        {uploadingThumb && <span className="text-[10px] text-indigo-600 block mt-1 font-bold">Mengunggah...</span>}
                                        <span className="text-[9px] text-gray-400 block mt-1 leading-relaxed">Maks: 5MB. Direkomendasikan: JPG / PNG berasio 1:1 atau 3:2</span>
                                    </div>
                                </div>
                            </div>

                            {/* Banner */}
                            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                                <label className="block text-[10px] font-extrabold text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded uppercase tracking-wider mb-3">
                                    Program Banner (Landscape / Header Ratio)
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        {formBanner ? (
                                            <img src={formBanner} alt="Banner preview" className="h-16 w-24 object-cover rounded-md border border-gray-300 shadow-sm" />
                                        ) : (
                                            <div className="h-16 w-24 rounded bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-[10px] font-extrabold">
                                                📷 Preview
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <input 
                                            type="file" 
                                            accept="image/*" 
                                            onChange={e => handleMediaUpload(e, 'banner')}
                                            disabled={uploadingBanner}
                                            className="text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[10px] file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                                        />
                                        {uploadingBanner && <span className="text-[10px] text-indigo-600 block mt-1 font-bold">Mengunggah...</span>}
                                        <span className="text-[9px] text-gray-400 block mt-1 leading-relaxed">Maks: 5MB. Direkomendasikan: JPG / PNG resolusi tinggi</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section 4: Short and Full Descriptions */}
                        <div className="space-y-4 border-t border-gray-100 pt-6">
                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Short Description *</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="Deskripsi singkat kurikulum dalam 1 kalimat (untuk card landing page)"
                                    value={formShortDesc}
                                    onChange={e => setFormShortDesc(e.target.value)}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Full Description (Markdown or Rich Text supports) *</label>
                                <textarea 
                                    required
                                    rows={5}
                                    placeholder="Tuliskan detail kurikulum selengkapnya, silabus, target, game plan, dsb..."
                                    value={formFullDesc}
                                    onChange={e => setFormFullDesc(e.target.value)}
                                    className="w-full text-xs font-semibold p-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                ></textarea>
                            </div>

                            {/* Status controls */}
                            <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-wider mb-1.5">Initial Publication Status *</label>
                                <div className="flex gap-4">
                                    {STATUSES.map(st => (
                                        <label key={st} className="flex items-center gap-2 cursor-pointer border border-gray-200 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition">
                                            <input 
                                                type="radio" 
                                                name="publication_status" 
                                                value={st} 
                                                checked={formStatus === st} 
                                                onChange={() => setFormStatus(st as any)}
                                                className="text-indigo-600 focus:ring-indigo-500 font-bold" 
                                            />
                                            <span className="text-xs font-bold text-gray-700">{st}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Submit Row */}
                        <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
                            <button 
                                type="button" 
                                onClick={() => setCurrentView('LIST')} 
                                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-700 font-bold text-xs rounded-lg transition"
                            >
                                Batal
                            </button>
                            <button 
                                type="submit" 
                                className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg shadow-sm transition"
                            >
                                Simpan Perubahan
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* VIEW DETAIL PAGE VIEW */}
            {currentView === 'VIEW' && activeProgram && (
                <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden max-w-4xl">
                    {/* Header Banner */}
                    <div className="relative h-48 bg-indigo-900 overflow-hidden">
                        {activeProgram.banner ? (
                            <img 
                                src={activeProgram.banner} 
                                alt={activeProgram.title} 
                                className="w-full h-full object-cover opacity-80" 
                                referrerPolicy="no-referrer"
                            />
                        ) : (
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-800 flex items-center justify-center">
                                <BookOpen className="text-indigo-200 opacity-20" size={100} />
                            </div>
                        )}
                        <button 
                            onClick={() => setCurrentView('LIST')} 
                            className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-black/50 text-white hover:bg-black/70 py-1.5 px-3 rounded-md text-xs font-bold transition backdrop-blur-xs"
                        >
                            <ArrowLeft size={14} /> Back to Directory
                        </button>

                        <div className="absolute bottom-4 left-6 flex items-center gap-4">
                            {activeProgram.thumbnail ? (
                                <img 
                                    src={activeProgram.thumbnail} 
                                    alt={activeProgram.title} 
                                    className="h-16 w-16 object-cover rounded-xl border-2 border-white shadow-md bg-white shrink-0" 
                                    referrerPolicy="no-referrer"
                                />
                            ) : (
                                <div className="h-16 w-16 rounded-xl bg-indigo-50 text-indigo-700 font-extrabold flex items-center justify-center text-xl border-2 border-white shadow-md shrink-0 uppercase">
                                    {(activeProgram.title || 'PR').substring(0, 2)}
                                </div>
                            )}
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[9px] font-extrabold uppercase tracking-wide bg-white/20 text-white border border-white/20 px-2.5 py-0.5 rounded backdrop-blur-xs">
                                        {activeProgram.program_code}
                                    </span>
                                    <span className={`text-[9px] font-extrabold uppercase tracking-wide border px-2.5 py-0.5 rounded ${
                                        activeProgram.status === 'PUBLISHED' ? 'bg-green-500 text-white border-green-400' :
                                        activeProgram.status === 'ARCHIVED' ? 'bg-red-500 text-white border-red-400' :
                                        'bg-amber-500 text-white border-status'
                                    }`}>
                                        {activeProgram.status}
                                    </span>
                                </div>
                                <h2 className="text-xl font-extrabold text-white mt-1">{activeProgram.title}</h2>
                            </div>
                        </div>

                        {/* Top Right Edit Button */}
                        <button 
                            onClick={() => openEditForm(activeProgram)}
                            className="absolute bottom-4 right-6 inline-flex items-center gap-1.5 bg-indigo-600 text-white hover:bg-indigo-700 py-1.5 px-3 rounded-md text-xs font-bold transition shadow-sm"
                        >
                            <Edit2 size={12} /> Edit Program
                        </button>
                    </div>

                    {/* Metadata specs */}
                    <div className="grid grid-cols-1 md:grid-cols-3 border-b border-gray-200">
                        <div className="p-4 flex items-center gap-3 border-r border-gray-100 bg-gray-50/50">
                            <Sparkles className="text-indigo-600" size={18} />
                            <div>
                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Kategori</span>
                                <span className="text-xs font-extrabold text-gray-900 uppercase">{activeProgram.category}</span>
                            </div>
                        </div>
                        
                        <div className="p-4 flex items-center gap-3 border-r border-gray-100 bg-gray-50/50">
                            <Clock className="text-indigo-600" size={18} />
                            <div>
                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Durasi</span>
                                <span className="text-xs font-extrabold text-gray-900">{activeProgram.duration} {activeProgram.duration_unit}</span>
                            </div>
                        </div>

                        <div className="p-4 flex items-center gap-3 bg-gray-50/50">
                            <Coins className="text-indigo-600" size={18} />
                            <div>
                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Reference Price</span>
                                <span className="text-xs font-extrabold text-indigo-700">{formatIDR(activeProgram.price_reference || 0)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Short description block */}
                        <div>
                            <h3 className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block mb-2">Short Description</h3>
                            <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/30 text-xs font-semibold text-indigo-950 leading-relaxed">
                                {activeProgram.description_short || "Belum ada deskripsi singkat."}
                            </div>
                        </div>

                        {/* Full Description block */}
                        <div>
                            <h3 className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block mb-2">Kurikulum lengkap / Silabus</h3>
                            <div className="p-5 rounded-xl border border-gray-200 text-xs text-gray-700 leading-relaxed bg-white whitespace-pre-wrap">
                                {activeProgram.description_full || "Belum tersedia rincian kurikulum lengkap."}
                            </div>
                        </div>

                        {/* Audit Details */}
                        <div className="border-t border-gray-100 pt-5 flex flex-wrap items-center justify-between text-[10px] text-gray-400">
                            <div className="flex items-center gap-1.5">
                                <Calendar size={12} />
                                <span>Dibuat pada: {new Date(activeProgram.created_at).toLocaleString()}</span>
                            </div>
                            <div>
                                <span>Pembaruan terakhir: {activeProgram.updated_at ? new Date(activeProgram.updated_at).toLocaleString() : 'N/A'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Return Bar */}
                    <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-end">
                        <button 
                            onClick={() => setCurrentView('LIST')} 
                            className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-300 text-gray-700 font-bold text-xs rounded-lg shadow-2xs transition"
                        >
                            Kembali ke Direktori Catalog
                        </button>
                    </div>
                </div>
            )}
        </PortalLayout>
    );
}
