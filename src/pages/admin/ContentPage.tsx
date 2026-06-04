import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import { 
  FileText, Image as ImageIcon, MessageSquare, HelpCircle, 
  Plus, Search, Edit2, Trash2, CheckCircle2, AlertCircle, 
  Star, ExternalLink, ArrowUp, ArrowDown, Eye, RefreshCw, 
  Sparkles, Check, X, Upload, Crop, AlertTriangle
} from 'lucide-react';

// Categories options config
const ARTICLE_CATEGORIES = ['EDUCATION', 'ANNOUNCEMENT', 'SUCCESS_STORY'];
const GALLERY_CATEGORIES = ['BANNER', 'ACTIVITY', 'EVENT', 'MEMORABILIA'];
const STATUSES = ['DRAFT', 'PUBLISHED', 'ARCHIVED'];

export default function ContentPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'articles';

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Statistics
  const [statistics, setStatistics] = useState<any>({
    articlesCount: 0,
    galleryCount: 0,
    testimonialsCount: 0,
    faqsCount: 0,
    publishedCount: 0,
    draftCount: 0
  });
  const [recentContent, setRecentContent] = useState<any[]>([]);

  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Data Lists
  const [articles, setArticles] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);

  // Modal Control States
  const [activeModal, setActiveModal] = useState<'article' | 'gallery' | 'testimonial' | 'faq' | null>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Form Fields - Article
  const [artTitle, setArtTitle] = useState('');
  const [artSlug, setArtSlug] = useState('');
  const [artThumbnail, setArtThumbnail] = useState('');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artContent, setArtContent] = useState('');
  const [artAuthor, setArtAuthor] = useState('');
  const [artCategory, setArtCategory] = useState('EDUCATION');
  const [artStatus, setArtStatus] = useState('DRAFT');

  // Form Fields - Gallery
  const [galTitle, setGalTitle] = useState('');
  const [galDescription, setGalDescription] = useState('');
  const [galImage, setGalImage] = useState('');
  const [galCategory, setGalCategory] = useState('ACTIVITY');
  const [galStatus, setGalStatus] = useState('DRAFT');

  // Form Fields - Testimonial
  const [testUserName, setTestUserName] = useState('');
  const [testUserRole, setTestUserRole] = useState('');
  const [testPhoto, setTestPhoto] = useState('');
  const [testText, setTestText] = useState('');
  const [testRating, setTestRating] = useState(5);
  const [testIsFeatured, setTestIsFeatured] = useState(false);
  const [testStatus, setTestStatus] = useState('DRAFT');

  // Form Fields - FAQ
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [faqSortOrder, setFaqSortOrder] = useState(0);
  const [faqStatus, setFaqStatus] = useState('DRAFT');

  // Interactive Cropping Workspace Fields
  const [cropImageBase64, setCropImageBase64] = useState<string | null>(null);
  const [cropResultBase64, setCropResultBase64] = useState<string | null>(null);
  const [cropPreset, setCropPreset] = useState<'articles' | 'gallery' | 'testimonials'>('gallery');
  const [cropX, setCropX] = useState(1);
  const [cropY, setCropY] = useState(1);
  const [croppedStatusWarning, setCroppedStatusWarning] = useState<string | null>(null);

  // Fetch Dashboard Statistics
  const loadStats = async () => {
    try {
      const res = await fetch('/api/content/statistics');
      const data = await res.json();
      if (data.success) {
        setStatistics(data.statistics);
        setRecentContent(data.recentContent || []);
      }
    } catch (e) {
      console.error('Failed to load content stats:', e);
    }
  };

  // Main CRUD loading router
  const loadTabData = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = '';
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (filterStatus) params.append('status', filterStatus);

      if (currentTab === 'articles') {
        if (filterCategory) params.append('category', filterCategory);
        url = `/api/articles?${params.toString()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.success) setArticles(data.data);
      } else if (currentTab === 'gallery') {
        if (filterCategory) params.append('category', filterCategory);
        url = `/api/gallery?${params.toString()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.success) setGallery(data.data);
      } else if (currentTab === 'testimonials') {
        url = `/api/testimonials?${params.toString()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.success) setTestimonials(data.data);
      } else if (currentTab === 'faq') {
        url = `/api/faqs?${params.toString()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.success) setFaqs(data.data);
      }
    } catch (e) {
      setError(`Gagal memuat data ${currentTab}: ` + String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
    loadTabData();
    // Reset filters on tab switch
    setFilterCategory('');
    setFilterStatus('');
  }, [currentTab, searchQuery, filterStatus, filterCategory]);

  const showNotification = (msg: string, isErr = false) => {
    if (isErr) {
      setError(msg);
      setTimeout(() => setError(null), 5000);
    } else {
      setSuccess(msg);
      setTimeout(() => setSuccess(null), 4000);
    }
  };

  // Format date helper
  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Base64 file selector helper
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'articles' | 'gallery' | 'testimonials') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      showNotification("Ukuran file melebihi 5MB. Silakan gunakan file yang lebih kecil.", true);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const b64 = reader.result as string;
      setCropImageBase64(b64);
      setCropPreset(type);
      setCroppedStatusWarning(null);
    };
    reader.readAsDataURL(file);
  };

  // Apply Mock Visual Cropping Tool
  const applyMockCrop = async () => {
    if (!cropImageBase64) return;
    setLoading(true);
    try {
      // Simulate crop and send to server API to generate static asset
      const serverRes = await fetch('/api/content/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: cropImageBase64,
          preset: cropPreset
        })
      });
      const serverData = await serverRes.json();
      if (!serverRes.ok) {
        throw new Error(serverData.error || 'Server rejected media upload');
      }

      if (cropPreset === 'articles') {
        setArtThumbnail(serverData.path);
      } else if (cropPreset === 'gallery') {
        setGalImage(serverData.path);
      } else if (cropPreset === 'testimonials') {
        setTestPhoto(serverData.path);
      }

      showNotification(`Upload media ${cropPreset} berhasil diproses.`);
      setCropImageBase64(null);
      setCropResultBase64(null);
    } catch (e) {
      showNotification("Kesalahan memotong/mengunggah gambar: " + String(e), true);
    } finally {
      setLoading(false);
    }
  };

  // Create or Update handler
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let body: any = {};
      let endpoint = '';
      let method = modalMode === 'create' ? 'POST' : 'PUT';

      if (currentTab === 'articles') {
        if (!artTitle || !artContent) throw new Error("Judul dan konten wajib diisi.");
        body = {
          title: artTitle,
          slug: artSlug,
          thumbnail: artThumbnail,
          excerpt: artExcerpt,
          content: artContent,
          author: artAuthor,
          category: artCategory,
          status: artStatus
        };
        endpoint = modalMode === 'create' ? '/api/articles' : `/api/articles/${selectedId}`;
      } else if (currentTab === 'gallery') {
        if (!galImage) throw new Error("Gambar galeri wajib diunggah.");
        body = {
          title: galTitle,
          description: galDescription,
          image: galImage,
          gallery_category: galCategory,
          status: galStatus
        };
        endpoint = modalMode === 'create' ? '/api/gallery' : `/api/gallery/${selectedId}`;
      } else if (currentTab === 'testimonials') {
        if (!testUserName || !testText) throw new Error("Nama dan teks testimoni wajib diisi.");
        body = {
          user_name: testUserName,
          user_role: testUserRole,
          photo: testPhoto,
          testimonial_text: testText,
          rating: Number(testRating),
          is_featured: testIsFeatured ? 1 : 0,
          status: testStatus
        };
        endpoint = modalMode === 'create' ? '/api/testimonials' : `/api/testimonials/${selectedId}`;
      } else if (currentTab === 'faq') {
        if (!faqQuestion || !faqAnswer) throw new Error("Pertanyaan dan Jawaban FAQ wajib diisi.");
        body = {
          question: faqQuestion,
          answer: faqAnswer,
          sort_order: Number(faqSortOrder),
          status: faqStatus
        };
        endpoint = modalMode === 'create' ? '/api/faqs' : `/api/faqs/${selectedId}`;
      }

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed saving content model.');
      }

      showNotification(`Item berhasil ${modalMode === 'create' ? 'ditambahkan' : 'diperbarui'}.`);
      setActiveModal(null);
      loadStats();
      loadTabData();
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  // Open creation modal
  const handleOpenCreate = () => {
    setModalMode('create');
    setSelectedId(null);
    setCropImageBase64(null);

    // Initial resets
    if (currentTab === 'articles') {
      setArtTitle('');
      setArtSlug('');
      setArtThumbnail('');
      setArtExcerpt('');
      setArtContent('');
      setArtAuthor('Tim Akademik');
      setArtCategory('EDUCATION');
      setArtStatus('DRAFT');
      setActiveModal('article');
    } else if (currentTab === 'gallery') {
      setGalTitle('');
      setGalDescription('');
      setGalImage('');
      setGalCategory('ACTIVITY');
      setGalStatus('DRAFT');
      setActiveModal('gallery');
    } else if (currentTab === 'testimonials') {
      setTestUserName('');
      setTestUserRole('Student');
      setTestPhoto('');
      setTestText('');
      setTestRating(5);
      setTestIsFeatured(false);
      setTestStatus('DRAFT');
      setActiveModal('testimonial');
    } else if (currentTab === 'faq') {
      setFaqQuestion('');
      setFaqAnswer('');
      setFaqSortOrder(0);
      setFaqStatus('DRAFT');
      setActiveModal('faq');
    }
  };

  // Open Edit Dialog with Preloaded Data
  const handleOpenEdit = (item: any) => {
    setModalMode('edit');
    setSelectedId(item.id);
    setCropImageBase64(null);

    if (currentTab === 'articles') {
      setArtTitle(item.title);
      setArtSlug(item.slug);
      setArtThumbnail(item.thumbnail || '');
      setArtExcerpt(item.excerpt || '');
      setArtContent(item.content || '');
      setArtAuthor(item.author || '');
      setArtCategory(item.category || 'EDUCATION');
      setArtStatus(item.status || 'DRAFT');
      setActiveModal('article');
    } else if (currentTab === 'gallery') {
      setGalTitle(item.title || '');
      setGalDescription(item.description || '');
      setGalImage(item.image);
      setGalCategory(item.gallery_category || 'ACTIVITY');
      setGalStatus(item.status || 'DRAFT');
      setActiveModal('gallery');
    } else if (currentTab === 'testimonials') {
      setTestUserName(item.user_name);
      setTestUserRole(item.user_role || '');
      setTestPhoto(item.photo || '');
      setTestText(item.testimonial_text || '');
      setTestRating(item.rating);
      setTestIsFeatured(item.is_featured === 1);
      setTestStatus(item.status || 'DRAFT');
      setActiveModal('testimonial');
    } else if (currentTab === 'faq') {
      setFaqQuestion(item.question);
      setFaqAnswer(item.answer);
      setFaqSortOrder(item.sort_order || 0);
      setFaqStatus(item.status || 'DRAFT');
      setActiveModal('faq');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus konten ini? Tindakan ini tidak dapat dibatalkan.")) return;
    try {
      let url = '';
      if (currentTab === 'articles') url = `/api/articles/${id}`;
      else if (currentTab === 'gallery') url = `/api/gallery/${id}`;
      else if (currentTab === 'testimonials') url = `/api/testimonials/${id}`;
      else if (currentTab === 'faq') url = `/api/faqs/${id}`;

      const res = await fetch(url, { method: 'DELETE' });
      if (res.ok) {
        showNotification("Item berhasil dihapus.");
        loadStats();
        loadTabData();
      } else {
        showNotification("Gagal menghapus item.", true);
      }
    } catch (e) {
      showNotification("Kesalahan menghapus item: " + String(e), true);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PUBLISHED':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'ARCHIVED':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <PortalLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* TOP COMPONENT: STATS BENTO BOARD */}
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Sparkles size={180} />
          </div>
          <div className="relative z-10">
            <span className="text-[10px] font-extrabold uppercase tracking-widest bg-indigo-500/20 text-indigo-200 px-3 py-1 rounded-full border border-indigo-500/30">
              Content Engine MVP Workspace
            </span>
            <h1 className="text-2xl font-extrabold mt-2 tracking-tight">Katalog Informasi Landing Page</h1>
            <p className="text-xs text-indigo-200 mt-1 max-w-xl">
              Kelola data dinamis Testimonial, FAQ, Artikel Blog, dan Dokumentasi Aktivitas Kelas secara tersentralisasi.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-6 relative z-10">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/5 shadow-inner">
              <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-wider block">Articles</span>
              <span className="text-2xl font-black mt-1 block font-mono">{statistics.articlesCount}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/5 shadow-inner">
              <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-wider block">Gallery</span>
              <span className="text-2xl font-black mt-1 block font-mono">{statistics.galleryCount}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/5 shadow-inner">
              <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-wider block">Testimonials</span>
              <span className="text-2xl font-black mt-1 block font-mono">{statistics.testimonialsCount}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/5 shadow-inner">
              <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-wider block">FAQs</span>
              <span className="text-2xl font-black mt-1 block font-mono">{statistics.faqsCount}</span>
            </div>
            <div className="bg-emerald-500/20 backdrop-blur-md p-4 rounded-xl border border-emerald-500/30 col-span-1">
              <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block">Published</span>
              <div className="flex items-center gap-1.5 mt-1">
                <CheckCircle2 size={16} className="text-emerald-400" />
                <span className="text-xl font-black font-mono">{statistics.publishedCount}</span>
              </div>
            </div>
            <div className="bg-amber-500/10 backdrop-blur-md p-4 rounded-xl border border-amber-500/35 col-span-1">
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">Draft</span>
              <div className="flex items-center gap-1.5 mt-1">
                <AlertCircle size={16} className="text-amber-400" />
                <span className="text-xl font-black font-mono">{statistics.draftCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* FEEDBACK BANNERS */}
        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 text-xs" role="alert">
            <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
            <div>
              <span className="font-extrabold block">Ada Masalah:</span>
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}

        {success && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-xl flex items-center gap-3 text-xs" role="alert">
            <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
            <div>
              <span className="font-extrabold block">Sukses:</span>
              <span className="font-medium">{success}</span>
            </div>
          </div>
        )}

        {/* WORKSPACE CONTROLLERS: TABS & FILTER ACTIONS */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-300 overflow-hidden">
          <div className="border-b border-gray-400 bg-gray-50 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* Elegant Tab Headers */}
            <div className="flex space-x-1 bg-gray-200/80 p-1.5 rounded-xl border border-gray-300 max-w-lg self-start">
              <button 
                onClick={() => setSearchParams({ tab: 'articles' })}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all ${currentTab === 'articles' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              >
                <FileText size={14} />
                Articles ({statistics.articlesCount})
              </button>
              <button 
                onClick={() => setSearchParams({ tab: 'gallery' })}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all ${currentTab === 'gallery' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              >
                <ImageIcon size={14} />
                Gallery ({statistics.galleryCount})
              </button>
              <button 
                onClick={() => setSearchParams({ tab: 'testimonials' })}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all ${currentTab === 'testimonials' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              >
                <MessageSquare size={14} />
                Testimonials ({statistics.testimonialsCount})
              </button>
              <button 
                onClick={() => setSearchParams({ tab: 'faq' })}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all ${currentTab === 'faq' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              >
                <HelpCircle size={14} />
                FAQ ({statistics.faqsCount})
              </button>
            </div>

            {/* Quick Actions */}
            <button 
              onClick={handleOpenCreate}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all uppercase tracking-wider"
            >
              <Plus size={16} />
              Tambah {currentTab === 'articles' ? 'Artikel' : currentTab === 'gallery' ? 'Foto Gallery' : currentTab === 'testimonials' ? 'Testimoni' : 'FAQ'}
            </button>
          </div>

          {/* SECONDARY CONTROLLERS: SEARCH & STATE FILTER PANELS */}
          <div className="p-4 bg-white border-b border-gray-300 grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3.5 top-3 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder={`Cari nama, judul, kata kunci konten ${currentTab}...`} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs border border-gray-400 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-400 font-medium"
              />
            </div>

            {/* Category selection (Only relevant for articles and gallery) */}
            {(currentTab === 'articles' || currentTab === 'gallery') ? (
              <select 
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)}
                className="border border-gray-400 rounded-xl px-3 py-2 text-xs focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-bold bg-white"
              >
                <option value="">Semua Kategori</option>
                {currentTab === 'articles' ? ARTICLE_CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                )) : GALLERY_CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            ) : (
              <div className="text-xs text-gray-300 flex items-center px-3 font-semibold font-mono bg-gray-50 border border-dashed rounded-xl">Filters Lock</div>
            )}

            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-400 rounded-xl px-3 py-2 text-xs focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-bold bg-white"
            >
              <option value="">Semua Status</option>
              {STATUSES.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* MAIN LISTINGS RENDER CHANNELS */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-gray-50/50">
              <RefreshCw className="animate-spin text-indigo-600 mb-3" size={32} />
              <p className="text-xs text-gray-500 font-bold font-mono">Menghubungkan data transaksi tabel SQLite...</p>
            </div>
          ) : (
            <div className="p-6 bg-white">
              
              {/* Tab channel: Articles */}
              {currentTab === 'articles' && (
                <div className="overflow-x-auto">
                  {articles.length === 0 ? (
                    <div className="text-center py-12 text-gray-400 font-medium text-xs">Belum ada artikel yang sesuai filter pencarian.</div>
                  ) : (
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-300 text-gray-500 text-[10px] uppercase font-extrabold bg-gray-50/50">
                          <th className="py-3 px-4">Info Artikel</th>
                          <th className="py-3 px-4">Kategori</th>
                          <th className="py-3 px-4">Penulis</th>
                          <th className="py-3 px-4">Tanggal Rilis</th>
                          <th className="py-3 px-3 text-center">Status</th>
                          <th className="py-3 px-4 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {articles.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50/80 transition text-xs">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-16 bg-gray-100 rounded overflow-hidden border border-gray-200 flex-shrink-0">
                                  {item.thumbnail ? (
                                    <img src={item.thumbnail} alt={item.title} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                                  ) : (
                                    <div className="h-full w-full flex items-center justify-center text-[9px] text-gray-400 bg-gray-50 font-bold uppercase font-mono">No Image</div>
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <h4 className="font-bold text-gray-900 truncate max-w-xs">{item.title}</h4>
                                  <p className="text-[10px] text-gray-500 truncate max-w-xs">{item.excerpt || 'Tanpa deskripsi cuplikan'}</p>
                                  <p className="text-[9px] text-gray-300 font-mono italic mt-0.5">slug: {item.slug}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-[10px] font-extrabold bg-indigo-50 border border-indigo-200 hover:border-indigo-400 text-indigo-700 px-2 py-0.5 rounded tracking-wide font-mono uppercase">
                                {item.category}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-semibold text-gray-700">{item.author || 'Admin'}</td>
                            <td className="py-3 px-4 text-gray-500 text-[11px] font-medium">{formatDate(item.published_at || item.created_at)}</td>
                            <td className="py-3 px-3 text-center">
                              <span className={`text-[9px] font-extrabold border px-2 py-0.5 rounded tracking-widest ${getStatusColor(item.status)}`}>
                                {item.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button 
                                  onClick={() => handleOpenEdit(item)}
                                  className="p-1.5 bg-gray-100 border border-gray-300 hover:border-indigo-400 hover:text-indigo-600 rounded-lg text-gray-500 transition-all"
                                  title="Edit data artikel"
                                >
                                  <Edit2 size={13} />
                                </button>
                                <button 
                                  onClick={() => handleDelete(item.id)}
                                  className="p-1.5 bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 rounded-lg transition-all"
                                  title="Hapus artikel"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* Tab channel: Gallery */}
              {currentTab === 'gallery' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gallery.length === 0 ? (
                    <div className="text-center col-span-full py-12 text-gray-400 font-medium text-xs">Belum ada dokumentasi aktivitas galeri.</div>
                  ) : (
                    gallery.map((item) => (
                      <div key={item.id} className="border border-gray-300 bg-gray-50 rounded-2xl overflow-hidden hover:shadow-md transition">
                        <div className="h-44 bg-gray-200 relative">
                          <img src={item.image} alt={item.title} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                          <div className="absolute top-2.5 right-2.5 flex gap-1 items-center">
                            <span className="text-[8px] bg-slate-900/80 backdrop-blur text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded font-extrabold font-mono uppercase tracking-widest">
                              {item.gallery_category}
                            </span>
                            <span className={`text-[8px] font-extrabold border px-2 py-0.5 rounded tracking-widest ${getStatusColor(item.status)}`}>
                              {item.status}
                            </span>
                          </div>
                        </div>
                        <div className="p-4 space-y-2">
                          <h4 className="text-xs font-extrabold text-gray-900 truncate">{item.title || 'Dokumentasi Tanpa Judul'}</h4>
                          <p className="text-[11px] text-gray-500 line-clamp-2 h-8 leading-relaxed font-medium">{item.description || 'Tidak ada deskripsi caption untuk gambar galeri ini.'}</p>
                          <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-[10px]">
                            <span className="text-gray-400 font-semibold font-mono">{formatDate(item.created_at).split(',')[0]}</span>
                            <div className="flex gap-1">
                              <button 
                                onClick={() => handleOpenEdit(item)}
                                className="p-1 px-2.5 bg-white border border-gray-300 hover:border-indigo-400 text-gray-600 hover:text-indigo-600 rounded-lg transition-all font-bold text-[10px] flex items-center gap-1"
                              >
                                <Edit2 size={10} /> Edit
                              </button>
                              <button 
                                onClick={() => handleDelete(item.id)}
                                className="p-1 bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 rounded-lg transition-all"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Tab channel: Testimonials */}
              {currentTab === 'testimonials' && (
                <div className="space-y-4">
                  {testimonials.length === 0 ? (
                    <div className="text-center py-12 text-gray-400 font-medium text-xs">Belum ada testimoni siswa atau wali murid.</div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {testimonials.map((item) => (
                        <div key={item.id} className="border border-gray-300 bg-white p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow-sm hover:border-gray-400 transition">
                          <div className="space-y-3">
                            <div className="flex items-center gap-3.5">
                              <div className="h-11 w-11 rounded-full overflow-hidden border border-gray-200 bg-gray-50 flex-shrink-0">
                                {item.photo ? (
                                  <img src={item.photo} alt={item.user_name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                                ) : (
                                  <div className="h-full w-full flex items-center justify-center text-xs text-indigo-700 bg-indigo-50 font-black uppercase">
                                    {item.user_name.charAt(0)}
                                  </div>
                                )}
                              </div>
                              <div className="min-w-0">
                                <h4 className="text-xs font-black text-gray-900 truncate">{item.user_name}</h4>
                                <p className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider">{item.user_role || 'Siswa'}</p>
                              </div>
                              <div className="ml-auto flex flex-col items-end gap-1">
                                <span className={`text-[8px] font-extrabold border px-2 py-0.5 rounded tracking-widest ${getStatusColor(item.status)}`}>
                                  {item.status}
                                </span>
                                {item.is_featured === 1 && (
                                  <span className="text-[8px] bg-amber-500/10 border border-amber-300 text-amber-700 px-1.5 py-0.5 rounded font-extrabold flex items-center gap-0.5">
                                    <Star size={9} className="fill-amber-500 text-amber-500" /> Featured
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Ratings Display */}
                            <div className="flex text-amber-400">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star 
                                  key={i} 
                                  size={13} 
                                  className={i < (item.rating || 5) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} 
                                />
                              ))}
                            </div>

                            <p className="text-xs text-gray-600 font-medium italic leading-relaxed">
                              &ldquo;{item.testimonial_text}&rdquo;
                            </p>
                          </div>

                          <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[10px]">
                            <span className="text-gray-400 font-semibold font-mono">Input: {formatDate(item.created_at).split(',')[0]}</span>
                            <div className="flex gap-1.5">
                              <button 
                                onClick={() => handleOpenEdit(item)}
                                className="p-1.5 bg-gray-100 border border-gray-300 hover:border-indigo-400 text-gray-600 hover:text-indigo-600 rounded-lg transition-all"
                                title="Edit testimonial"
                              >
                                <Edit2 size={12} />
                              </button>
                              <button 
                                onClick={() => handleDelete(item.id)}
                                className="p-1.5 bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 rounded-lg transition-all"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab channel: FAQ */}
              {currentTab === 'faq' && (
                <div className="space-y-4">
                  {faqs.length === 0 ? (
                    <div className="text-center py-12 text-gray-400 font-medium text-xs">Belum ada FAQ terdaftar dalam database.</div>
                  ) : (
                    <div className="border border-gray-300 rounded-2xl overflow-hidden divide-y divide-gray-200 bg-white">
                      {faqs.map((item, index) => (
                        <div key={item.id} className="p-5 hover:bg-gray-50/50 transition">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3">
                              <span className="h-6 w-6 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-xs text-indigo-700 font-mono">
                                {index + 1}
                              </span>
                              <div>
                                <h4 className="text-xs font-extrabold text-gray-900 leading-relaxed">{item.question}</h4>
                                <p className="text-xs text-gray-600 mt-2 font-medium leading-relaxed bg-gray-50 border border-gray-200 rounded-xl p-3 max-w-4xl">{item.answer}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className="text-[10px] bg-slate-100 text-slate-800 px-2 py-0.5 rounded font-mono font-bold border" title="Urutan urutan">
                                Sort: {item.sort_order || 0}
                              </span>
                              <span className={`text-[9px] font-extrabold border px-2 py-0.5 rounded tracking-widest ${getStatusColor(item.status)}`}>
                                {item.status}
                              </span>
                              <button 
                                onClick={() => handleOpenEdit(item)}
                                className="p-1.5 bg-gray-100 border border-gray-300 hover:border-indigo-400 text-gray-600 hover:text-indigo-600 rounded-lg transition"
                              >
                                <Edit2 size={12} />
                              </button>
                              <button 
                                onClick={() => handleDelete(item.id)}
                                className="p-1.5 bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 rounded-lg transition"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          )}
        </div>
      </div>

      {/* ======================================================= */}
      {/* 2. POPUP MODAL DIALOGUES FOR EDITING & CREATION SCHEMAS */}
      {/* ======================================================= */}
      {activeModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-gray-400 shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="bg-indigo-900 text-white p-5 flex items-center justify-between border-b border-indigo-950">
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest bg-white/20 px-2.5 py-1 rounded">
                  {modalMode === 'create' ? 'Input Form New' : 'Database Update'}
                </span>
                <h3 className="text-base font-bold mt-1">
                  {currentTab === 'articles' ? 'Katalog Artikel' : currentTab === 'gallery' ? 'Aset Galeri Dokumentasi' : currentTab === 'testimonials' ? 'Testimoni Review' : 'Tanya Jawab FAQ'}
                </h3>
              </div>
              <button 
                onClick={() => { setActiveModal(null); setCropImageBase64(null); }}
                className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Content */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">

              {/* INTERACTIVE CROPPER PANEL IF COMPONENT IMAGE UPLOAD IN PROGRESS */}
              {cropImageBase64 && (
                <div className="bg-slate-50 border border-indigo-100 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs pb-3 border-b border-gray-200">
                    <span className="font-extrabold text-indigo-900 flex items-center gap-1.5">
                      <Crop size={16} /> Workspace Editor Media ({cropPreset})
                    </span>
                    <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded">
                      Dimensi Rekomendasi: {cropPreset === 'testimonials' ? '1:1 Square (Rounded Profile)' : cropPreset === 'articles' ? '16:9 Banner aspect ratio' : '4:3 Standard Picture'}
                    </span>
                  </div>

                  {/* Standard file warning guidelines from spec */}
                  <div className="p-3 bg-amber-50 border border-amber-300 text-amber-900 rounded-xl space-y-1.5 text-xs">
                    <div className="flex gap-2 items-center font-bold">
                      <AlertTriangle size={14} className="text-amber-600" />
                      Aturan Media Content Landing Page:
                    </div>
                    <ul className="list-disc list-inside text-[11px] space-y-0.5 font-medium pl-1 text-amber-800">
                      <li>Foto Testimonial: Maksimal 2MB, format persegi 1:1, rasio crop otomatis untuk estetika sirkular.</li>
                      <li>Galeri: Resolusi optimal 1200x800px, didukung filter DRAFT saat review administrasi.</li>
                      <li>Unggah media akan segera dijadikan static path URL internal di server SQLite.</li>
                    </ul>
                  </div>

                  <div className="flex flex-col md:flex-row gap-5 items-center justify-center">
                    <div className="border border-gray-300 rounded-xl overflow-hidden bg-slate-200 relative max-h-80 max-w-md">
                      <img src={cropImageBase64} alt="Source cropping selection" className="max-h-60 max-w-full object-contain" />
                      
                      {/* Virtual cropping overlay to guide user */}
                      <div className="absolute inset-4 border-2 border-indigo-500 border-dashed rounded flex items-center justify-center pointer-events-none bg-slate-900/10">
                        <span className="bg-indigo-600/90 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
                          Safe-Area Aspect Crop
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 w-full max-w-xs text-center md:text-left">
                      <h5 className="text-xs font-bold text-gray-800">Pilih Frame Output Visual</h5>
                      <div className="grid grid-cols-3 gap-2">
                        <button 
                          type="button" 
                          onClick={() => { setCropX(1); setCropY(1); }} 
                          className={`p-2 border rounded-lg text-xs font-bold transition ${cropX === 1 && cropY === 1 ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                        >
                          1:1 Square
                        </button>
                        <button 
                          type="button" 
                          onClick={() => { setCropX(4); setCropY(3); }} 
                          className={`p-2 border rounded-lg text-xs font-bold transition ${cropX === 4 && cropY === 3 ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                        >
                          4:3 Photo
                        </button>
                        <button 
                          type="button" 
                          onClick={() => { setCropX(16); setCropY(9); }} 
                          className={`p-2 border rounded-lg text-xs font-bold transition ${cropX === 16 && cropY === 9 ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                        >
                          16:9 Wide
                        </button>
                      </div>

                      <div className="flex gap-2 pt-2 justify-center md:justify-start">
                        <button 
                          type="button" 
                          onClick={applyMockCrop}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow"
                        >
                          <Check size={14} /> Terapkan & Unggah
                        </button>
                        <button 
                          type="button" 
                          onClick={() => setCropImageBase64(null)}
                          className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-xl"
                        >
                          Batal
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBFORM: ARTICLES */}
              {currentTab === 'articles' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Judul Artikel *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Contoh: Belajar Grammar Seru Tanpa Rumus"
                      value={artTitle}
                      onChange={(e) => {
                        setArtTitle(e.target.value);
                        // Auto-slugify on creation title change
                        if (modalMode === 'create') {
                          setArtSlug(e.target.value.toLowerCase()
                            .replace(/[^a-z0-9\s-]/g, '')
                            .replace(/\s+/g, '-')
                            .replace(/-+/g, '-'));
                        }
                      }}
                      className="w-full text-xs font-medium border border-gray-400 rounded-xl px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">URL Slug (Unik) *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="belajar-grammar-seru"
                      value={artSlug}
                      onChange={(e) => setArtSlug(e.target.value)}
                      className="w-full text-xs font-mono border border-gray-400 rounded-xl px-3 py-2 bg-gray-50 focus:border-indigo-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Kategori Artikel</label>
                    <select 
                      value={artCategory}
                      onChange={(e) => setArtCategory(e.target.value)}
                      className="w-full text-xs font-bold border border-gray-400 rounded-xl px-3 py-2 bg-white focus:ring-1 focus:ring-indigo-500"
                    >
                      {ARTICLE_CATEGORIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Penulis / Author</label>
                    <input 
                      type="text" 
                      placeholder="Tim Akademik"
                      value={artAuthor}
                      onChange={(e) => setArtAuthor(e.target.value)}
                      className="w-full text-xs border border-gray-400 rounded-xl px-3 py-2"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Status Publikasi</label>
                    <select 
                      value={artStatus}
                      onChange={(e) => setArtStatus(e.target.value)}
                      className="w-full text-xs font-bold border border-gray-400 rounded-xl px-3 py-2 bg-white focus:ring-1 focus:ring-indigo-500"
                    >
                      {STATUSES.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Thumbnail Banner Image</label>
                    <div className="flex gap-3 items-center">
                      <input 
                        type="text" 
                        placeholder="/storage/content/articles/image.jpg"
                        value={artThumbnail}
                        onChange={(e) => setArtThumbnail(e.target.value)}
                        className="flex-1 text-xs font-mono border border-gray-400 rounded-xl px-3 py-2 bg-gray-50"
                      />
                      <label className="cursor-pointer bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-700 text-indigo-600 text-xs px-4 py-2 rounded-xl border border-indigo-200 font-bold transition-all flex items-center gap-1">
                        <Upload size={14} /> Pilih File
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleFileChange(e, 'articles')} 
                        />
                      </label>
                    </div>
                    {artThumbnail && (
                      <div className="mt-2 h-20 w-36 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                        <img src={artThumbnail} alt="Thumbnail preview" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Ringkasan Pendek (Excerpt)</label>
                    <textarea 
                      placeholder="Tulis kutipan singkat artikel di sini maksimal 2-3 kalimat..."
                      value={artExcerpt}
                      onChange={(e) => setArtExcerpt(e.target.value)}
                      className="w-full text-xs border border-gray-400 rounded-xl px-3 py-2 h-16 resize-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Isi Konten Artikel *</label>
                    <textarea 
                      required
                      placeholder="Ketik seluruh isi artikel di sini..."
                      value={artContent}
                      onChange={(e) => setArtContent(e.target.value)}
                      className="w-full text-xs border border-gray-400 rounded-xl px-3 py-2 h-44 resize-y focus:ring-1 focus:ring-indigo-500 font-medium leading-relaxed"
                    />
                  </div>
                </div>
              )}

              {/* SUBFORM: GALLERY */}
              {currentTab === 'gallery' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Judul Galeri / FotoCaption</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Keseruan Aktivitas Kelas Level Beginners"
                      value={galTitle}
                      onChange={(e) => setGalTitle(e.target.value)}
                      className="w-full text-xs border border-gray-400 rounded-xl px-3 py-2"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Kategori Galeri</label>
                    <select 
                      value={galCategory}
                      onChange={(e) => setGalCategory(e.target.value)}
                      className="w-full text-xs font-bold border border-gray-400 rounded-xl px-3 py-2 bg-white"
                    >
                      {GALLERY_CATEGORIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Status</label>
                    <select 
                      value={galStatus}
                      onChange={(e) => setGalStatus(e.target.value)}
                      className="w-full text-[13px] font-bold border border-gray-400 rounded-xl px-3 py-2 bg-white"
                    >
                      {STATUSES.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Media Gambar Galeri *</label>
                    <div className="flex gap-3 items-center">
                      <input 
                        type="text" 
                        required
                        placeholder="/storage/content/gallery/pembagian_sertifikat.jpg"
                        value={galImage}
                        onChange={(e) => setGalImage(e.target.value)}
                        className="flex-1 text-xs font-mono border border-gray-400 rounded-xl px-3 py-2 bg-gray-50"
                      />
                      <label className="cursor-pointer bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-700 text-indigo-600 text-xs px-4 py-2 rounded-xl border border-indigo-200 font-bold transition-all flex items-center gap-1">
                        <Upload size={14} /> Pilih File
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleFileChange(e, 'gallery')} 
                        />
                      </label>
                    </div>
                    {galImage && (
                      <div className="mt-2 h-36 w-60 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                        <img src={galImage} alt="Gallery item preview" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Deskripsi Keterangan Gambar</label>
                    <textarea 
                      placeholder="Tuliskan keterangan detail pendukung foto dokumentasi di sini..."
                      value={galDescription}
                      onChange={(e) => setGalDescription(e.target.value)}
                      className="w-full text-xs border border-gray-400 rounded-xl px-3 py-2 h-20 resize-none font-medium leading-relaxed"
                    />
                  </div>
                </div>
              )}

              {/* SUBFORM: TESTIMONIALS */}
              {currentTab === 'testimonials' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Nama Siswa / Wali Murid *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Contoh: Kinanti Aulia"
                      value={testUserName}
                      onChange={(e) => setTestUserName(e.target.value)}
                      className="w-full text-xs font-semibold border border-gray-400 rounded-xl px-3 py-2 focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Role / Identitas Kerja</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Student / Alumni / Parent"
                      value={testUserRole}
                      onChange={(e) => setTestUserRole(e.target.value)}
                      className="w-full text-xs border border-gray-400 rounded-xl px-3 py-2"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Rating Kelulusan (Stars)</label>
                    <select 
                      value={testRating}
                      onChange={(e) => setTestRating(Number(e.target.value))}
                      className="w-full text-xs font-bold border border-gray-400 rounded-xl px-3 py-2 bg-white"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ (5 - Luar Biasa)</option>
                      <option value="4">⭐⭐⭐⭐ (4 - Sangat Bagus)</option>
                      <option value="3">⭐⭐⭐ (3 - Cukup)</option>
                      <option value="2">⭐⭐ (2 - Kurang)</option>
                      <option value="1">⭐ (1 - Buruk)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Status Publikasi</label>
                    <select 
                      value={testStatus}
                      onChange={(e) => setTestStatus(e.target.value)}
                      className="w-full text-xs font-bold border border-gray-400 rounded-xl px-3 py-2 bg-white"
                    >
                      {STATUSES.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Foto Profil</label>
                    <div className="flex gap-3 items-center">
                      <input 
                        type="text" 
                        placeholder="/storage/content/testimonials/avatar.png"
                        value={testPhoto}
                        onChange={(e) => setTestPhoto(e.target.value)}
                        className="flex-1 text-xs font-mono border border-gray-400 rounded-xl px-3 py-2 bg-gray-50"
                      />
                      <label className="cursor-pointer bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-700 text-indigo-600 text-xs px-4 py-2 rounded-xl border border-indigo-200 font-bold transition-all flex items-center gap-1">
                        <Upload size={14} /> Pilih File
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleFileChange(e, 'testimonials')} 
                        />
                      </label>
                    </div>
                    {testPhoto && (
                      <div className="mt-2 h-14 w-14 overflow-hidden rounded-full border-2 border-indigo-400 bg-gray-50">
                        <img src={testPhoto} alt="Avatar profile preview" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id="testIsFeatured"
                        checked={testIsFeatured}
                        onChange={(e) => setTestIsFeatured(e.target.checked)}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                      />
                      <label htmlFor="testIsFeatured" className="text-xs font-extrabold text-gray-800 leading-none cursor-pointer">
                        Unggulkan di Halaman Utama Landing Page (Is Featured / Showcase Carousel)
                      </label>
                    </div>
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Teks Isi Testimoni *</label>
                    <textarea 
                      required
                      placeholder="Belajar di sini sangat menyenangkan, materinya terstruktur dan pengajar ramah..."
                      value={testText}
                      onChange={(e) => setTestText(e.target.value)}
                      className="w-full text-xs border border-gray-400 rounded-xl px-3 py-2 h-24 resize-none leading-relaxed font-semibold italic"
                    />
                  </div>
                </div>
              )}

              {/* SUBFORM: FAQ */}
              {currentTab === 'faq' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Pertanyaan / Question *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Contoh: Apakah tersedia kelas trial gratis?"
                      value={faqQuestion}
                      onChange={(e) => setFaqQuestion(e.target.value)}
                      className="w-full text-xs font-bold border border-gray-400 rounded-xl px-3 py-2 text-gray-900"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Urutan Tampilan FAQ (Sort Order)</label>
                    <input 
                      type="number" 
                      required
                      value={faqSortOrder}
                      onChange={(e) => setFaqSortOrder(Number(e.target.value))}
                      className="w-full text-xs font-mono border border-gray-400 rounded-xl px-3 py-2 bg-gray-50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Status FAQ</label>
                    <select 
                      value={faqStatus}
                      onChange={(e) => setFaqStatus(e.target.value)}
                      className="w-full text-xs font-bold border border-gray-400 rounded-xl px-3 py-2 bg-white"
                    >
                      {STATUSES.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wide">Jawaban / Answer *</label>
                    <textarea 
                      required
                      placeholder="Ya, tentu kami menyediakan sesi trial sebanyak 1 kali berdurasi 45 menit..."
                      value={faqAnswer}
                      onChange={(e) => setFaqAnswer(e.target.value)}
                      className="w-full text-xs border border-gray-400 rounded-xl px-3 py-2 h-36 resize-y focus:ring-1 focus:ring-indigo-500 font-medium leading-relaxed"
                    />
                  </div>
                </div>
              )}

              {/* Modal Actions Footer */}
              <div className="mt-8 pt-4 border-t border-gray-200 flex items-center justify-end gap-2 text-xs">
                <button 
                  type="button" 
                  onClick={() => { setActiveModal(null); setCropImageBase64(null); }}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl border border-gray-300 transition-all uppercase tracking-wider"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 uppercase tracking-wider"
                >
                  <Check size={14} /> {modalMode === 'create' ? 'Simpan Baru' : 'Update Perubahan'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </PortalLayout>
  );
}
