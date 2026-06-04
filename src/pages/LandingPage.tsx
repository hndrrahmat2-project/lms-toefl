import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  BookOpen, Mail, Phone, MapPin, ArrowRight, ArrowLeft, Menu, X, 
  ChevronDown, ChevronUp, Star, Calendar, MessageSquare, Award, Clock,
  ArrowUpRight, Heart, Users, Sparkles, Check, ChevronRight, Globe, Layers, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Models representation
interface Program {
  id: number;
  program_code: string;
  program_name: string;
  description: string;
  duration: number;
  duration_unit: string;
  status: string;
}

interface Package {
  id: number;
  program_id: number;
  package_code: string;
  package_name: string;
  description: string;
  duration: number;
  duration_unit: string;
  price: number;
  max_students: number;
  status: string;
  program_name?: string;
}

interface Testimonial {
  id: number;
  user_name: string;
  user_role: string;
  photo: string;
  testimonial_text: string;
  rating: number;
  is_featured: number;
  status: string;
}

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
  media_type: string;
  gallery_category: string;
  status: string;
}

interface Article {
  id: number;
  title: string;
  slug: string;
  thumbnail: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  status: string;
  created_at: string;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
  sort_order: number;
  status: string;
}

export default function LandingPage() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // States for database driven data
  const [loading, setLoading] = useState(true);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [packages, setPackages] = useState<Package[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  // Configuration settings (Branding & Global Profile Variables)
  const [branding, setBranding] = useState({
    name: 'English Learning Ecosystem Platform',
    tagline: 'Mastering English, Empowering Futures',
    hero_title: 'Unlock Global Opportunities Through English Mastery',
    hero_subtitle: 'A cutting-edge, comprehensive ecosystem platform offering certified programs, interactive digital modules, and personalized mentoring.',
    hero_cta_label: 'Mulai Belajar Sekarang',
    hero_cta_url: '/register',
    hero_secondary_label: 'Lihat Program Akademis',
    hero_secondary_url: 'programs-section',
    hero_banner_mode: 'auto',

    about_text: 'Kami percaya bahasa Inggris adalah gerbang utama bagi masa depan global. English Learning Ecosystem Platform hadir sebagai solusi edukasi modern yang mengintegrasikan kurikulum berstandar internasional dengan mentoring interaktif yang menyenangkan dan fleksibel.',
    about_vision: 'Melahirkan talenta Indonesia yang aktif, percaya diri, dan tersertifikasi resmi secara internasional untuk menghadapi pasar global.',
    about_mission: 'Menyelenggarakan program akademis yang terarah, memfasilitasi sertifikasi, merekrut pengatur berdedikasi tinggi, serta mendistribusikan materi ajar inovatif berbasis teknologi.',
    about_highlights: 'Kurikulum Internasional, Mentoring Personal 24/7, Sertifikat Kompetensi Resmi, Kelas Kecil Interaktif, Jaringan Global Terintegrasi',
    about_history: '',

    highlight_1_title: '',
    highlight_1_description: '',
    highlight_2_title: '',
    highlight_2_description: '',
    highlight_3_title: '',
    highlight_3_description: '',
    highlight_4_title: '',
    highlight_4_description: '',
    highlight_5_title: '',
    highlight_5_description: '',
    highlight_6_title: '',
    highlight_6_description: '',

    address: 'Jl. Pemuda No. 42, Purwokerto, Jawa Tengah, Indonesia',
    phone: '0812-3456-7890',
    whatsapp: '6281234567890',
    whatsapp_label: 'Hubungi via WhatsApp Siaga',
    whatsapp_message: 'Halo, saya ingin informasi program belajar.',
    email: 'info@englishlearningplatform.com',
    city: 'Purwokerto',
    postal_code: '53114',
    country: 'Indonesia',

    instagram: 'https://instagram.com/englishlearn',
    facebook: 'https://facebook.com/englishlearn',
    youtube: 'https://youtube.com/englishlearn',
    tiktok: 'https://tiktok.com/@englishlearn',
    linkedin_url: '',
    telegram_url: '',

    google_maps_embed_url: '',
    google_maps_place_name: '',
    google_maps_latitude: '',
    google_maps_longitude: '',

    cta_title: 'Siap Memulai Petualangan Belajar Anda?',
    cta_description: 'Gabung dengan ribuan siswa cerdas lainnya dan akselerasi karir masa depan Anda bersama program kami.',
    cta_button_label: 'Daftar Sekarang Juga',
    cta_button_url: '/register',

    footer_about: 'Solusi ekosistem belajar digital pertama yang memadukan CMS, sistem kurikulum, dan verifikasi bukti transfer pembayaran bank secara real-time.',
    footer_copyright: 'Seluruh Hak Cipta Dilindungi Undang-Undang.',
    footer_note: 'Binaan Resmi English Learning Ecosystem Global.'
  });

  // Modern UI Modals and Active items
  const [activeProgramModal, setActiveProgramModal] = useState<Program | null>(null);
  const [activeArticleModal, setActiveArticleModal] = useState<Article | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [galleryTab, setGalleryTab] = useState<'ALL' | 'ACTIVITY' | 'EVENT' | 'MEMORABILIA'>('ALL');
  
  // Carousel active slider on Testimonials & Hero Banners
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 1. Fetch dynamic settings
        const settingsRes = await fetch('/api/settings');
        const settingsData = await settingsRes.json();
        if (settingsData.success && settingsData.data) {
          const map = settingsData.data;
          setBranding(prev => ({
            ...prev,
            name: map.platform_name || map.org_name || prev.name,
            tagline: map.org_tagline || prev.tagline,
            
            // Hero
            hero_title: map.hero_title || map.landing_hero_title || prev.hero_title,
            hero_subtitle: map.hero_subtitle || map.landing_hero_subtitle || prev.hero_subtitle,
            hero_cta_label: map.hero_cta_label || prev.hero_cta_label,
            hero_cta_url: map.hero_cta_url || prev.hero_cta_url,
            hero_secondary_label: map.hero_secondary_label || prev.hero_secondary_label,
            hero_secondary_url: map.hero_secondary_url || prev.hero_secondary_url,
            hero_banner_mode: map.hero_banner_mode || prev.hero_banner_mode,

            // Profile & About text
            about_text: map.organization_description || map.about_text || prev.about_text,
            about_vision: map.organization_vision || map.about_vision || prev.about_vision,
            about_mission: map.organization_mission || map.about_mission || prev.about_mission,
            about_highlights: map.about_highlights || prev.about_highlights,
            about_history: map.organization_history || prev.about_history,

            // Highlights list
            highlight_1_title: map.highlight_1_title || prev.highlight_1_title,
            highlight_1_description: map.highlight_1_description || prev.highlight_1_description,
            highlight_2_title: map.highlight_2_title || prev.highlight_2_title,
            highlight_2_description: map.highlight_2_description || prev.highlight_2_description,
            highlight_3_title: map.highlight_3_title || prev.highlight_3_title,
            highlight_3_description: map.highlight_3_description || prev.highlight_3_description,
            highlight_4_title: map.highlight_4_title || prev.highlight_4_title,
            highlight_4_description: map.highlight_4_description || prev.highlight_4_description,
            highlight_5_title: map.highlight_5_title || prev.highlight_5_title,
            highlight_5_description: map.highlight_5_description || prev.highlight_5_description,
            highlight_6_title: map.highlight_6_title || prev.highlight_6_title,
            highlight_6_description: map.highlight_6_description || prev.highlight_6_description,

            // Location
            address: map.org_address || map.contact_address || map.address || prev.address,
            phone: map.org_phone || map.contact_phone || map.phone || prev.phone,
            whatsapp: map.primary_whatsapp_number || map.org_whatsapp || map.whatsapp || prev.whatsapp,
            whatsapp_label: map.primary_whatsapp_label || prev.whatsapp_label,
            whatsapp_message: map.primary_whatsapp_message || prev.whatsapp_message,
            email: map.contact_email || map.org_email || map.email || prev.email,
            city: map.contact_city || prev.city,
            postal_code: map.contact_postal_code || prev.postal_code,
            country: map.contact_country || prev.country,

            // Socials
            instagram: map.instagram_url || map.instagram || prev.instagram,
            facebook: map.facebook_url || map.facebook || prev.facebook,
            youtube: map.youtube_url || map.youtube || prev.youtube,
            tiktok: map.tiktok_url || map.tiktok || prev.tiktok,
            linkedin_url: map.linkedin_url || prev.linkedin_url,
            telegram_url: map.telegram_url || prev.telegram_url,

            // Maps
            google_maps_embed_url: map.google_maps_embed_url || map.maps_embed_url || prev.google_maps_embed_url,
            google_maps_place_name: map.google_maps_place_name || prev.google_maps_place_name,
            google_maps_latitude: map.google_maps_latitude || prev.google_maps_latitude,
            google_maps_longitude: map.google_maps_longitude || prev.google_maps_longitude,

            // Landing Bottom CTA Area
            cta_title: map.cta_title || prev.cta_title,
            cta_description: map.cta_description || prev.cta_description,
            cta_button_label: map.cta_button_label || prev.cta_button_label,
            cta_button_url: map.cta_button_url || prev.cta_button_url,

            // Footer Areas
            footer_about: map.footer_about || prev.footer_about,
            footer_copyright: map.footer_copyright || prev.footer_copyright,
            footer_note: map.footer_note || prev.footer_note
          }));
        }

        // 2. Fetch published programs
        const programsRes = await fetch('/api/programs');
        const programsData = await programsRes.json();
        if (programsData && Array.isArray(programsData)) {
          // Fallback array or mapping
          setPrograms(programsData.filter((p: any) => p.status === 'PUBLISHED' || !p.status));
        } else if (programsData?.success && Array.isArray(programsData.data)) {
          setPrograms(programsData.data.filter((p: any) => p.status === 'PUBLISHED' || p.status === 'ACTIVE'));
        }

        // 3. Fetch active packages
        const packagesRes = await fetch('/api/packages');
        const packagesData = await packagesRes.json();
        if (packagesData?.success && Array.isArray(packagesData.data)) {
          setPackages(packagesData.data.filter((pkg: any) => pkg.status === 'ACTIVE'));
        } else if (Array.isArray(packagesData)) {
          setPackages(packagesData.filter((pkg: any) => pkg.status === 'ACTIVE' || !pkg.status));
        }

        // 4. Fetch published testimonials
        const testimonialsRes = await fetch('/api/testimonials');
        const testimonialsData = await testimonialsRes.json();
        if (testimonialsData?.success && Array.isArray(testimonialsData.data)) {
          setTestimonials(testimonialsData.data.filter((t: any) => t.status === 'PUBLISHED'));
        }

        // 5. Fetch published media gallery
        const galleryRes = await fetch('/api/gallery');
        const galleryData = await galleryRes.json();
        if (galleryData?.success && Array.isArray(galleryData.data)) {
          setGallery(galleryData.data.filter((g: any) => g.status === 'PUBLISHED' || !g.status));
        }

        // 6. Fetch published articles
        const articlesRes = await fetch('/api/articles');
        const articlesData = await articlesRes.json();
        if (articlesData?.success && Array.isArray(articlesData.data)) {
          setArticles(articlesData.data.filter((a: any) => a.status === 'PUBLISHED'));
        }

        // 7. Fetch active FAQs
        const faqsRes = await fetch('/api/faqs');
        const faqsData = await faqsRes.json();
        if (faqsData?.success && Array.isArray(faqsData.data)) {
          setFaqs(faqsData.data.filter((f: any) => f.status === 'ACTIVE' || !f.status));
        }
      } catch (err) {
        console.error("Error populating dynamic landing page data sources:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  const handleScrollTo = (elementId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(elementId);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  // Gallery categories list (Filter logic)
  const banners = gallery.filter(g => g.gallery_category === 'BANNER');
  const activityGallery = gallery.filter(g => g.gallery_category !== 'BANNER');
  
  const filteredGallery = activityGallery.filter(item => {
    if (galleryTab === 'ALL') return true;
    return item.gallery_category === galleryTab;
  });

  // Why choose us items helper from input (about_highlights)
  const whyHighlights = branding.about_highlights.split(',').map(item => item.trim()).filter(Boolean);

  // Dynamic Highlights List (Supports custom title & description or legacy comma-separated values)
  const highlightItems = [
    { title: branding.highlight_1_title, desc: branding.highlight_1_description },
    { title: branding.highlight_2_title, desc: branding.highlight_2_description },
    { title: branding.highlight_3_title, desc: branding.highlight_3_description },
    { title: branding.highlight_4_title, desc: branding.highlight_4_description },
    { title: branding.highlight_5_title, desc: branding.highlight_5_description },
    { title: branding.highlight_6_title, desc: branding.highlight_6_description }
  ].filter(item => item.title && item.title.trim() !== '');

  const parsedHighlights = highlightItems.length > 0 ? highlightItems : whyHighlights.map((h, i) => {
    const defaultDescriptions = [
      'Kurikulum berstandar internasional yang disesuaikan untuk efektivitas tinggi.',
      'Mentoring personal siaga 24/7 purna interaksi harian.',
      'Sertifikat resmi kompetensi yang diakui luas di duniakerja.',
      'Sesi tatap muka kelas kecil interaktif bernilai adaptasi tinggi.',
      'Akses jaringan komunitas alumni global yang bersinergi.',
      'Bank modul materi ajar digital inovatif yang terus berkembang.'
    ];
    return {
      title: h,
      desc: defaultDescriptions[i % defaultDescriptions.length]
    };
  });

  const getInitials = (userName: string) => {
    if (!userName) return 'S';
    return userName.trim().split(/\s+/).slice(0, 2).map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans selection:bg-indigo-600 selection:text-white">
      {/* Decorative Golden Ribbon Banner top */}
      <div className="h-1.5 w-full bg-amber-500 shrink-0"></div>

      {/* ================= SECTION 1: GLOBAL HEADER ================= */}
      <header id="landing-header" className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo Brand Name */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 cursor-pointer group text-left">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md scale-95 group-hover:scale-100 transition-transform duration-300">
              <BookOpen size={20} />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black text-gray-950 tracking-tight leading-tight">
                {branding.name}
              </h1>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mt-0.5">
                {branding.tagline}
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold text-gray-600 uppercase tracking-wider">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-indigo-600 cursor-pointer transition">Home</button>
            <button onClick={() => handleScrollTo('programs-section')} className="hover:text-indigo-600 cursor-pointer transition">Programs</button>
            <button onClick={() => handleScrollTo('packages-section')} className="hover:text-indigo-600 cursor-pointer transition">Packages</button>
            <button onClick={() => handleScrollTo('about-section')} className="hover:text-indigo-600 cursor-pointer transition">About Us</button>
            <button onClick={() => handleScrollTo('testimonials-section')} className="hover:text-indigo-600 cursor-pointer transition">Testimonials</button>
            <button onClick={() => handleScrollTo('articles-section')} className="hover:text-indigo-600 cursor-pointer transition">Articles</button>
            <button onClick={() => handleScrollTo('faq-section')} className="hover:text-indigo-600 cursor-pointer transition">FAQ</button>
            <button onClick={() => handleScrollTo('contact-section')} className="hover:text-indigo-600 cursor-pointer transition">Contact</button>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Link 
              to="/login" 
              className="text-xs font-black text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-4 py-2 rounded-xl transition uppercase tracking-wider shadow-sm"
            >
              Masuk
            </Link>
            <Link 
              to="/register" 
              className="text-xs font-black text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl transition uppercase tracking-wider shadow-md border border-indigo-700 hover:shadow"
            >
              Daftar Sekarang
            </Link>
          </div>

          {/* Mobile Hamburg Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden h-10 w-10 flex items-center justify-center border border-gray-300 rounded-xl hover:bg-slate-50 transition cursor-pointer text-gray-700"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-200 bg-white overflow-hidden shadow-lg absolute w-full left-0 right-0 z-40"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col font-sans uppercase tracking-widest text-xs font-bold text-gray-700 text-center">
                <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="py-2 border-b border-gray-50 hover:text-indigo-600 cursor-pointer">Home</button>
                <button onClick={() => handleScrollTo('programs-section')} className="py-2 border-b border-gray-50 hover:text-indigo-600 cursor-pointer">Programs</button>
                <button onClick={() => handleScrollTo('packages-section')} className="py-2 border-b border-gray-50 hover:text-indigo-600 cursor-pointer">Packages</button>
                <button onClick={() => handleScrollTo('about-section')} className="py-2 border-b border-gray-50 hover:text-indigo-600 cursor-pointer">About Us</button>
                <button onClick={() => handleScrollTo('testimonials-section')} className="py-2 border-b border-gray-50 hover:text-indigo-600 cursor-pointer">Testimonials</button>
                <button onClick={() => handleScrollTo('articles-section')} className="py-2 border-b border-gray-50 hover:text-indigo-600 cursor-pointer">Articles</button>
                <button onClick={() => handleScrollTo('faq-section')} className="py-2 border-b border-gray-50 hover:text-indigo-600 cursor-pointer">FAQ</button>
                <button onClick={() => handleScrollTo('contact-section')} className="py-2 border-b border-gray-100 hover:text-indigo-600 cursor-pointer">Contact</button>
                
                <div className="pt-2 flex flex-col gap-2 sm:hidden">
                  <Link to="/login" className="py-3 text-center rounded-xl bg-slate-100 hover:bg-slate-200 border text-indigo-700">
                    Masuk
                  </Link>
                  <Link to="/register" className="py-3 text-center rounded-xl bg-indigo-600 text-white font-extrabold shadow">
                    Daftar Sekarang
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section id="hero-slider-section" className="relative bg-slate-900 overflow-hidden text-white min-h-[500px] lg:min-h-[640px] flex items-center">
        {(branding.hero_banner_mode !== 'single' && (branding.hero_banner_mode === 'slider' || banners.length > 0)) && banners.length > 0 ? (
          // Dynamic Slider Gallery banners
          <div className="absolute inset-0 z-0">
            {banners.map((item, index) => (
              <div 
                key={item.id} 
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === activeBannerIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              >
                <img 
                  src={item.image} 
                  alt={item.title || "Banner"} 
                  className="w-full h-full object-cover brightness-35" 
                  referrerPolicy="no-referrer"
                />
                {/* Visual subtle vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
              </div>
            ))}
            
            {/* Banner navigation dots */}
            {banners.length > 1 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {banners.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveBannerIndex(i)} 
                    className={`h-2.5 rounded-full transition-all ${i === activeBannerIndex ? 'w-8 bg-amber-500' : 'w-2.5 bg-white/40'}`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          // Default illustration layout if no banners uploaded or if mode is set to 'single'
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 z-0 opacity-100">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.15),transparent_45%)]"></div>
            <div className="absolute inset-y-0 right-0 w-1/2 hidden lg:flex items-center justify-center opacity-15">
              <BookOpen size={450} className="text-white" />
            </div>
          </div>
        )}

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col justify-center">
          <div className="max-w-3xl text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-widest bg-amber-500 text-slate-950 uppercase mb-6 animate-pulse">
              <Sparkles size={12} /> Live CMS Dynamic Platform
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              {(branding.hero_banner_mode !== 'single' && banners[activeBannerIndex]?.title) ? banners[activeBannerIndex].title : branding.hero_title}
            </h1>
            
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-medium font-sans">
              {(branding.hero_banner_mode !== 'single' && banners[activeBannerIndex]?.description) ? banners[activeBannerIndex].description : branding.hero_subtitle}
            </p>

            <div className="mt-10 flex flex-wrap gap-4 items-center">
              {branding.hero_cta_url?.startsWith('/') ? (
                <Link 
                  to={branding.hero_cta_url} 
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase px-8 py-4 rounded-xl border border-indigo-700 transition shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.02] flex items-center gap-2"
                >
                  {branding.hero_cta_label || "Mulai Belajar Sekarang"} <ArrowRight size={16} />
                </Link>
              ) : (
                <a 
                  href={branding.hero_cta_url || "#"} 
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase px-8 py-4 rounded-xl border border-indigo-700 transition shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.02] flex items-center gap-2"
                >
                  {branding.hero_cta_label || "Mulai Belajar Sekarang"} <ArrowRight size={16} />
                </a>
              )}

              {branding.hero_secondary_label && (
                branding.hero_secondary_url?.startsWith('/') ? (
                  <Link 
                    to={branding.hero_secondary_url} 
                    className="bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs tracking-wider uppercase px-8 py-4 rounded-xl border border-white/25 transition backdrop-blur-sm flex items-center gap-1.5"
                  >
                    {branding.hero_secondary_label}
                  </Link>
                ) : (
                  <button 
                    onClick={() => handleScrollTo(branding.hero_secondary_url || 'programs-section')} 
                    className="bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs tracking-wider uppercase px-8 py-4 rounded-xl border border-white/25 transition backdrop-blur-sm flex items-center gap-1.5"
                  >
                    {branding.hero_secondary_label}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: ABOUT SECTION ================= */}
      <section id="about-section" className="py-20 lg:py-32 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Visual illustration of the institution / stats */}
            <div className="relative">
              <div className="aspect-video lg:aspect-square bg-slate-100 rounded-3xl border border-gray-300 overflow-hidden shadow-md relative">
                {activityGallery.length > 0 ? (
                  <img 
                    src={activityGallery[0].image} 
                    alt="About our learning hub" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-slate-200 flex flex-col items-center justify-center p-8 text-center text-indigo-700">
                    <BookOpen size={96} className="text-indigo-400 mb-4 animate-bounce-slow" />
                    <span className="font-extrabold text-xs uppercase tracking-widest text-gray-500">DYNAMIC CMS ENVIRONMENT</span>
                  </div>
                )}
                
                {/* Micro floating info badge */}
                <div className="absolute bottom-6 right-6 bg-indigo-600 text-white p-5 rounded-2xl shadow-xl border border-indigo-700 max-w-xs hidden sm:block">
                  <h4 className="font-bold text-sm">Organisasi Berlisensi Resmi</h4>
                  <p className="text-[11px] text-indigo-100 mt-1 leading-relaxed">Seluruh sistem, materi ajar, dan sertifikat dinaungi oleh pengelolaan kurikulum berizin resmi.</p>
                </div>
              </div>
            </div>

            {/* Content text */}
            <div>
              <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                Profil Ekosistem Belajar
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight mt-4 leading-tight">
                Tentang {branding.name}
              </h2>
              
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium mt-4">
                {branding.about_text}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                <div className="p-5 bg-slate-50 border border-gray-200 rounded-2xl">
                  <h3 className="text-xs font-black uppercase text-indigo-700 tracking-wider flex items-center gap-1.5 mb-2">
                    <Sparkles size={14} /> Visi
                  </h3>
                  <p className="text-gray-600 text-xs leading-relaxed font-semibold">
                    {branding.about_vision}
                  </p>
                </div>

                <div className="p-5 bg-slate-50 border border-gray-200 rounded-2xl">
                  <h3 className="text-xs font-black uppercase text-indigo-700 tracking-wider flex items-center gap-1.5 mb-2">
                    <ShieldCheck size={14} /> Misi
                  </h3>
                  <p className="text-gray-600 text-xs leading-relaxed font-semibold">
                    {branding.about_mission}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 4: PROGRAMS SECTION ================= */}
      <section id="programs-section" className="py-20 lg:py-32 bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
              Katalog Kurikulum Akademis
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight mt-4">
              Daftar Program Studi Unggulan
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium tracking-wide">
              Pilih program belajar terstruktur yang melayani bermacam tingkatan usia, level kompetensi, serta fokus karir masa depan Anda.
            </p>
          </div>

          {loading ? (
            <div className="py-12 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">Memuat program akademis...</div>
          ) : programs.length === 0 ? (
            <div className="bg-white p-12 text-center border rounded-2xl max-w-md mx-auto shadow-sm">
              <Layers size={40} className="mx-auto text-gray-300 mb-2" />
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Belum Ada Program Studi Aktif</p>
              <p className="text-[11px] text-gray-400 mt-1">Gunakan Admin Portal untuk memposting katalog program pertama Anda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.slice(0, 6).map((item) => (
                <div 
                  id={`program-card-${item.id}`}
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="p-6">
                    {/* Media Thumbnail or Dynamic fallback */}
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-black text-xs uppercase mb-5 group-hover:scale-105 transition-transform">
                      {item.program_code.substring(0, 3)}
                    </div>

                    <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-100 font-black tracking-widest uppercase">
                      Code: {item.program_code}
                    </span>

                    <h3 className="text-lg font-bold text-gray-950 mt-3 tracking-snug transition group-hover:text-indigo-600">
                      {item.program_name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-2.5 leading-relaxed font-medium line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="p-6 pt-0 border-t border-gray-100 flex items-center justify-between bg-slate-50/50">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wide flex items-center gap-1">
                      <Clock size={12} className="text-indigo-500" />
                      {item.duration} {item.duration_unit}
                    </span>
                    
                    <button 
                      onClick={() => setActiveProgramModal(item)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 transition uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                    >
                      Detail Program <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ================= SECTION 5: PACKAGES SECTION ================= */}
      <section id="packages-section" className="py-20 lg:py-32 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
              Pilihan Paket Keanggotaan
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight mt-4">
              Investasi Pendidikan Terbaik Anda
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium tracking-wide">
              Pilih paket langganan belajar berdurasi fleksibel sesuai ritme belajar harian dan ketersediaan anggaran.
            </p>
          </div>

          {loading ? (
            <div className="py-12 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">Memuat daftar paket investasi...</div>
          ) : packages.length === 0 ? (
            <div className="bg-slate-50 p-12 text-center border border-gray-300 rounded-2xl max-w-md mx-auto">
              <Award size={40} className="mx-auto text-gray-300 mb-2" />
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Belum Ada Paket Kelas Yang Aktif</p>
              <p className="text-[11px] text-gray-400 mt-1">Hubungi departemen akademik untuk mendaftarkan SKU paket investasi digital Anda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch justify-center">
              {packages.map((pkg) => (
                <div 
                  id={`package-card-${pkg.id}`}
                  key={pkg.id}
                  className="bg-white border-2 border-gray-300 rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-indigo-500 hover:shadow-lg relative"
                >
                  <div>
                    {/* Hot label for featured packages */}
                    {pkg.price > 450000 && (
                      <span className="absolute top-4 right-4 text-[8px] bg-indigo-600 text-white px-2 py-0.5 rounded-full font-black tracking-widest uppercase">
                        Terpopuler
                      </span>
                    )}

                    <span className="text-[9px] font-black tracking-widest uppercase text-indigo-600 bg-indigo-50 rounded px-2.5 py-1 border border-indigo-100 inline-block font-mono">
                      {pkg.package_code}
                    </span>

                    <h3 className="text-xl font-bold text-gray-950 mt-4 leading-tight">
                      {pkg.package_name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-2 leading-relaxed font-semibold h-12 overflow-hidden line-clamp-2">
                      {pkg.description || "Dilengkapi dengan live tutoring interaktif, ujian bersertifikat, dan forum siswa terpadu."}
                    </p>

                    <div className="mt-6 border-t border-gray-150 pt-6">
                      <span className="text-3xl font-black text-indigo-600 tracking-tight">
                        {formatRupiah(pkg.price)}
                      </span>
                      <span className="text-xs font-extrabold text-gray-400 uppercase tracking-widest block mt-1">
                        Durasi Kelas: {pkg.duration} {pkg.duration_unit}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3.5 text-xs text-gray-600 font-semibold border-t border-gray-100 pt-6">
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-indigo-600 shrink-0" />
                        <span>Kapasitas maks: {pkg.max_students || 'Kelas Terbatas'} Siswa / Batch</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-indigo-600 shrink-0" />
                        <span>Materi Digital Terarah & Video Modul</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-indigo-600 shrink-0" />
                        <span>Sertifikat Kelulusan Ujian Final</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-indigo-600 shrink-0" />
                        <span>Mentoring Whatsapp Group Siaga</span>
                      </li>
                    </ul>
                  </div>

                  <Link 
                    to={`/register?package=${pkg.id}`} 
                    className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-xl font-black text-xs tracking-wider uppercase border border-indigo-700 text-center shadow-sm block transition hover:shadow"
                  >
                    Enroll Sekarang
                  </Link>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ================= SECTION 6: WHY CHOOSE US ================= */}
      <section className="py-20 bg-indigo-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(79,70,229,0.15),transparent_40%)]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-300 bg-indigo-900/40 border border-indigo-800 px-3 py-1 rounded-full">
              Suku Keunggulan Platform
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mt-4">
              Mengapa Siswa Memilih Kami?
            </h2>
            <p className="text-xs text-indigo-200 mt-2 font-medium tracking-wide">
              Metodologi pembelajaran terstruktur kami membuktikan hasil lulusan yang berkompeten tinggi di dunia global.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {parsedHighlights.map((highlight, idx) => {
              const icons = [Award, Users, Globe, BookOpen, ShieldCheck, Sparkles];
              const IconComp = icons[idx % icons.length] || Sparkles;
              return (
                <div 
                  key={idx}
                  className="bg-indigo-900/30 border border-indigo-800/60 p-6 rounded-3xl hover:bg-indigo-900/50 transition-colors"
                >
                  <div className="h-11 w-11 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center justify-center mb-4">
                    <IconComp size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-wide font-sans">
                    {highlight.title}
                  </h3>
                  <p className="text-xs text-indigo-200 leading-relaxed font-semibold mt-2 font-sans">
                    {highlight.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================= SECTION 7: TESTIMONIALS SECTION ================= */}
      <section id="testimonials-section" className="py-20 lg:py-32 bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
              Cerita Sukses Alumni
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight mt-4">
              Dengar Langsung Dari Pembelajar
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium tracking-wide">
              Review asli dari alumni siswa kami yang kini telah berhasil berkarir dan menempuh studi di kancah internasional.
            </p>
          </div>

          {testimonials.length === 0 ? (
            <div className="bg-white p-12 text-center border rounded-2xl max-w-md mx-auto shadow-sm">
              <MessageSquare size={40} className="mx-auto text-gray-300 mb-2" />
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Belum Ada Testimoni Pembelajar</p>
              <p className="text-[11px] text-gray-400 mt-1">Lembaga belum merilis kutipan testimoni resmi pembelajar untuk publik.</p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto bg-white border border-gray-300 rounded-3xl shadow-sm p-6 sm:p-12 relative overflow-hidden">
              <div className="absolute top-6 right-8 text-7xl font-serif text-indigo-100 select-none">“</div>
              
              <div className="min-h-[160px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonials[activeTestimonialIndex]?.rating || 5)].map((_, i) => (
                      <Star key={i} size={16} className="text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  
                  <p className="text-sm sm:text-base text-slate-700 font-medium italic leading-relaxed">
                    "{testimonials[activeTestimonialIndex]?.testimonial_text}"
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-100">
                  {testimonials[activeTestimonialIndex]?.photo ? (
                    <img 
                      src={testimonials[activeTestimonialIndex].photo} 
                      alt={testimonials[activeTestimonialIndex].user_name} 
                      className="h-12 w-12 rounded-full object-cover border-2 border-indigo-200 shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold border-2 border-indigo-200 text-sm">
                      {getInitials(testimonials[activeTestimonialIndex]?.user_name)}
                    </div>
                  )}
                  <div>
                    <h4 className="text-sm font-bold text-gray-950">
                      {testimonials[activeTestimonialIndex]?.user_name}
                    </h4>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      {testimonials[activeTestimonialIndex]?.user_role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Slider Controls */}
              {testimonials.length > 1 && (
                <div className="flex items-center justify-end gap-2 mt-6">
                  <button 
                    onClick={() => setActiveTestimonialIndex(prev => prev === 0 ? testimonials.length - 1 : prev - 1)}
                    className="h-8 w-8 rounded-lg border border-gray-300 hover:bg-slate-50 transition flex items-center justify-center text-gray-650 cursor-pointer"
                    aria-label="Previous testimonials"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <span className="text-xs font-mono font-bold text-gray-400">
                    {activeTestimonialIndex + 1} / {testimonials.length}
                  </span>
                  <button 
                    onClick={() => setActiveTestimonialIndex(prev => prev === testimonials.length - 1 ? 0 : prev + 1)}
                    className="h-8 w-8 rounded-lg border border-gray-300 hover:bg-slate-50 transition flex items-center justify-center text-gray-650 cursor-pointer"
                    aria-label="Next testimonials"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </section>

      {/* ================= SECTION 8: GALLERY SECTION ================= */}
      <section className="py-20 lg:py-32 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
              Galeri Dokumentasi
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight mt-4">
              Momen & Aktivitas Pembelajaran
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium tracking-wide">
              Dokumentasi nyata kegiatan kelas terpadu, selebrasi wisuda, kemah bahasa, serta ujian resmi peserta kursus.
            </p>
          </div>

          {/* Filter Tab Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider">
            {(['ALL', 'ACTIVITY', 'EVENT', 'MEMORABILIA'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setGalleryTab(tab)}
                className={`px-4 py-2 rounded-xl border transition cursor-pointer ${
                  galleryTab === tab 
                    ? 'bg-indigo-600 text-white border-indigo-700 font-black shadow-sm' 
                    : 'bg-white border-gray-300 text-gray-600 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {filteredGallery.length === 0 ? (
            <div className="py-12 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">Belum ada dokumentasi untuk kategori ini.</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredGallery.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setLightboxImage(item.image)}
                  className="group bg-slate-100 border border-gray-200 rounded-2xl overflow-hidden aspect-square relative cursor-pointer hover:scale-103 transition-transform duration-300"
                >
                  <img 
                    src={item.image} 
                    alt={item.title || "Gallery Item"} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                    <h4 className="text-white text-xs font-black truncate">{item.title || "Momen Belajar"}</h4>
                    <p className="text-slate-300 text-[10px] truncate mt-0.5">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ================= SECTION 9: ARTICLES SECTION ================= */}
      <section id="articles-section" className="py-20 lg:py-32 bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
              Kabar & Edukasi Terkini
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight mt-4">
              Artikel & Wawasan Terbaru
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium tracking-wide">
              Tips praktis penguasaan grammar harian, kosakata TOEFL/IELTS terbaru, serta info beasiswa luar negeri.
            </p>
          </div>

          {articles.length === 0 ? (
            <div className="bg-white p-12 text-center border rounded-2xl max-w-md mx-auto shadow-sm">
              <Calendar size={40} className="mx-auto text-gray-300 mb-2" />
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Belum Ada Publikasi Berita</p>
              <p className="text-[11px] text-gray-400 mt-1">Seksi portal artikel publikasi belum diisi oleh tim marketing digital.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.slice(0, 3).map((article) => (
                <div 
                  id={`article-card-${article.id}`}
                  key={article.id}
                  className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/10] bg-slate-100 border-b border-gray-250 relative overflow-hidden">
                      {article.thumbnail ? (
                        <img 
                          src={article.thumbnail} 
                          alt={article.title} 
                          className="w-full h-full object-cover group-hover:scale-102 transition duration-300"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-slate-200 flex items-center justify-center text-indigo-500">
                          <BookOpen size={48} />
                        </div>
                      )}
                      
                      <span className="absolute top-4 left-4 text-[9px] bg-slate-900/80 text-white font-extrabold tracking-widest uppercase px-2.5 py-1 rounded shadow-sm backdrop-blur-xs">
                        {article.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <p className="text-[10px] font-bold text-gray-400 mt-1">
                        Diterbitkan pada {new Date(article.created_at || Date.now()).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      
                      <h3 className="text-base font-bold text-gray-950 mt-2 tracking-snug hover:text-indigo-600 transition line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-xs text-gray-500 mt-2 leading-relaxed font-semibold line-clamp-3">
                        {article.excerpt || "Baca selengkapnya mengenai tips belajar, beasiswa internasional, serta berita terkini seputar dunia akademis bahasa Inggris."}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button 
                      onClick={() => setActiveArticleModal(article)}
                      className="text-xs font-black text-indigo-600 hover:text-indigo-800 transition uppercase tracking-widest flex items-center gap-1.5 cursor-pointer"
                    >
                      Baca Selengkapnya <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ================= SECTION 10: FAQ SECTION ================= */}
      <section id="faq-section" className="py-20 lg:py-32 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
              Pusat Jawaban Bantuan
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight mt-4">
              Pertanyaan Sering Diajukan (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium tracking-wide">
              Temukan jawaban kilat terkait metode pembelajaran, legalitas sertifikat, model verifikasi pembayaran, serta skema pembatasan kelas.
            </p>
          </div>

          {faqs.length === 0 ? (
            <div className="bg-slate-50 p-8 text-center border rounded-2xl">
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Modul FAQ Kosong</p>
            </div>
          ) : (
            <div className="space-y-4 font-sans">
              {faqs.map((faq, index) => (
                <div 
                  id={`faq-item-${faq.id}`}
                  key={faq.id} 
                  className="border border-gray-300 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-indigo-100"
                >
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left bg-slate-55/40 hover:bg-slate-50 transition cursor-pointer text-gray-950"
                  >
                    <span className="font-bold text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                    {openFaqIndex === index ? <ChevronUp size={18} className="text-indigo-650" /> : <ChevronDown size={18} className="text-gray-400" />}
                  </button>

                  <AnimatePresence initial={false}>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 border-t border-gray-150 text-xs sm:text-sm text-slate-650 leading-relaxed font-semibold bg-white">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ================= SECTION 11: CONTACT SECTION ================= */}
      <section id="contact-section" className="py-20 lg:py-32 bg-slate-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 sm:gap-16 items-start">
            
            {/* Contact Details Column */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                  Komunikasi & NOC
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight mt-4">
                  Hubungi Tim Kami
                </h2>
                <p className="text-xs text-gray-550 mt-2 font-medium tracking-wide">
                  Kami siaga membantu segala pertanyaan pendaftaran siswa baru, kemitraan institusi, verifikasi invoice, atau bantuan server troubleshooting.
                </p>
              </div>

              <div className="space-y-4 pt-4 text-xs font-semibold text-slate-700">
                <div className="flex items-start gap-3.5">
                  <MapPin size={20} className="text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-gray-400 text-[10px] uppercase tracking-wider block">Lokasi Kantor Pusat</span>
                    <p className="text-gray-800 leading-relaxed mt-0.5">{branding.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone size={20} className="text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-gray-400 text-[10px] uppercase tracking-wider block">Telepon Kantor</span>
                    <p className="text-gray-800 leading-relaxed mt-0.5">{branding.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail size={20} className="text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-gray-400 text-[10px] uppercase tracking-wider block">Email NOC/Support</span>
                    <p className="text-gray-800 leading-relaxed mt-0.5">{branding.email}</p>
                  </div>
                </div>
              </div>

              {/* Responsive Direct Call to Action WhatsApp */}
              <a 
                href={`https://wa.me/${branding.whatsapp}${branding.whatsapp_message ? `?text=${encodeURIComponent(branding.whatsapp_message)}` : ''}`}
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs tracking-wider uppercase px-6 py-3.5 rounded-xl border border-emerald-700 transition shadow hover:shadow-emerald-500/20"
              >
                {branding.whatsapp_label || "Hubungi via WhatsApp Siaga"}
              </a>
            </div>

            {/* Google Maps Embed Location */}
            <div className="lg:col-span-2">
              <div className="w-full bg-white border border-gray-300 rounded-3xl p-4 shadow-sm">
                {branding.maps_embed_url ? (
                  <div className="h-80 sm:h-96 rounded-2xl overflow-hidden border border-gray-250 relative">
                    <iframe 
                      title="Google Maps Embed Location"
                      src={branding.maps_embed_url} 
                      className="w-full h-full border-0" 
                      allowFullScreen={true} 
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="h-80 sm:h-96 rounded-2xl bg-indigo-50 border border-indigo-100 flex flex-col items-center justify-center text-center p-6 text-indigo-700 overflow-hidden relative">
                    <Globe size={48} className="text-indigo-400 animate-spin-slow" />
                    <span className="font-extrabold text-xs uppercase tracking-widest mt-2">{branding.name} Hub</span>
                    <p className="text-[11px] text-gray-500 mt-1 max-w-sm font-semibold">{branding.address}</p>
                    
                    {/* Subtle map grids graphics simulation */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.06),transparent_65%)] pointer-events-none"></div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 11.5: BOTTOM CTA ================= */}
      <section className="py-20 lg:py-32 bg-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.1),transparent_40%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_30%)]"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight font-sans">
            {branding.cta_title}
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-indigo-100 font-medium max-w-3xl mx-auto font-sans">
            {branding.cta_description}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {branding.cta_button_url?.startsWith('/') ? (
              <Link 
                to={branding.cta_button_url}
                className="inline-flex items-center gap-2 bg-white text-indigo-600 font-extrabold px-10 py-5 rounded-2xl shadow-xl hover:shadow-indigo-900/40 transition-all hover:scale-[1.03] uppercase tracking-wider text-xs sm:text-sm"
              >
                {branding.cta_button_label} <ArrowRight size={20} />
              </Link>
            ) : (
              <a 
                href={branding.cta_button_url || "#"}
                className="inline-flex items-center gap-2 bg-white text-indigo-600 font-extrabold px-10 py-5 rounded-2xl shadow-xl hover:shadow-indigo-900/40 transition-all hover:scale-[1.03] uppercase tracking-wider text-xs sm:text-sm"
              >
                {branding.cta_button_label} <ArrowRight size={20} />
              </a>
            )}
            
            <a 
              href={`https://wa.me/${branding.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-indigo-500/20 text-white border border-indigo-400/30 font-extrabold px-10 py-5 rounded-2xl backdrop-blur-md transition-all hover:bg-indigo-500/30 uppercase tracking-wider text-xs sm:text-sm"
            >
              Konsultasi Program Gratis
            </a>
          </div>
        </div>
      </section>

      {/* ================= SECTION 12: FOOTER ================= */}
      <footer className="bg-indigo-950 text-white font-sans border-t-2 border-amber-500 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.07),transparent_50%5)] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h4 className="text-base font-black tracking-tight">{branding.name}</h4>
                  <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mt-0.5">{branding.tagline}</p>
                </div>
              </div>
              <p className="text-xs text-indigo-200 leading-relaxed font-semibold max-w-md font-sans">
                {branding.footer_about || "Solusi ekosistem belajar digital pertama yang memadukan CMS, sistem kurikulum, dan verifikasi bukti transfer pembayaran bank secara real-time."}
              </p>
              {branding.footer_note && (
                <div className="text-[10px] font-mono text-amber-400">
                  {branding.footer_note}
                </div>
              )}
            </div>

            {/* Quick base links column */}
            <div className="md:col-span-2 space-y-4">
              <h5 className="text-[11px] font-black uppercase text-amber-500 tracking-wider">Organisasi</h5>
              <ul className="space-y-2 text-xs text-indigo-200 font-semibold uppercase tracking-wider">
                <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-amber-400 transition cursor-pointer">Home</button></li>
                <li><button onClick={() => handleScrollTo('programs-section')} className="hover:text-amber-400 transition cursor-pointer">Programs</button></li>
                <li><button onClick={() => handleScrollTo('packages-section')} className="hover:text-amber-400 transition cursor-pointer">Packages</button></li>
                <li><button onClick={() => handleScrollTo('testimonials-section')} className="hover:text-amber-400 transition cursor-pointer">Testimonial</button></li>
                <li><button onClick={() => handleScrollTo('contact-section')} className="hover:text-amber-400 transition cursor-pointer">Contact Us</button></li>
              </ul>
            </div>

            {/* Portal security access keys */}
            <div className="md:col-span-2 space-y-4">
              <h5 className="text-[11px] font-black uppercase text-amber-500 tracking-wider">Portal Access</h5>
              <ul className="space-y-2 text-xs text-indigo-200 font-semibold uppercase tracking-wider">
                <li><Link to="/login" className="hover:text-amber-400 transition">Portal Login</Link></li>
                <li><Link to="/register" className="hover:text-amber-400 transition">Portal Register</Link></li>
                <li><Link to="/forgot-password" className="hover:text-amber-400 transition">Forgot Password</Link></li>
                <li><Link to="/app/dashboard" className="hover:text-amber-400 transition">Staff Desk Panel</Link></li>
              </ul>
            </div>

            {/* Support NOC column */}
            <div className="md:col-span-3 space-y-4">
              <h5 className="text-[11px] font-black uppercase text-amber-500 tracking-wider">Social Media</h5>
              <div className="flex flex-wrap gap-2.5">
                {branding.instagram && (
                  <a href={branding.instagram} target="_blank" rel="noreferrer" className="h-8 px-2.5 rounded bg-indigo-900 border border-indigo-805 hover:bg-indigo-800 text-xs font-extrabold flex items-center justify-center tracking-wide hover:text-amber-400 transition">
                    Instagram
                  </a>
                )}
                {branding.facebook && (
                  <a href={branding.facebook} target="_blank" rel="noreferrer" className="h-8 px-2.5 rounded bg-indigo-900 border border-indigo-805 hover:bg-indigo-800 text-xs font-extrabold flex items-center justify-center tracking-wide hover:text-amber-400 transition">
                    Facebook
                  </a>
                )}
                {branding.youtube && (
                  <a href={branding.youtube} target="_blank" rel="noreferrer" className="h-8 px-2.5 rounded bg-indigo-900 border border-indigo-805 hover:bg-indigo-800 text-xs font-extrabold flex items-center justify-center tracking-wide hover:text-amber-400 transition">
                    YouTube
                  </a>
                )}
                {branding.tiktok && (
                  <a href={branding.tiktok} target="_blank" rel="noreferrer" className="h-8 px-2.5 rounded bg-indigo-900 border border-indigo-805 hover:bg-indigo-800 text-xs font-extrabold flex items-center justify-center tracking-wide hover:text-amber-400 transition">
                    TikTok
                  </a>
                )}
              </div>
              <div className="text-[11px] font-semibold text-indigo-300 pt-2 selection:bg-indigo-600">
                Email Support: <br />
                <span className="font-mono text-white text-xs">{branding.email}</span>
              </div>
            </div>

          </div>

          <div className="mt-16 pt-8 border-t border-indigo-900 text-center text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} {branding.name}. Seluruh Hak Cipta Dilindungi Undang-Undang.</span>
            <span className="text-[9px] bg-indigo-900 px-3 py-1 rounded border border-indigo-850">VERSION 1.0 (PRODUCTION COMPLIANT)</span>
          </div>
        </div>
      </footer>


      {/* ================= MODAL & STAGE LIGHTBOX HOOKS ================= */}
      
      {/* 1. Lightbox Image Gallery Preview Container */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
        >
          <button 
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 h-10 w-10 text-white hover:bg-white/10 rounded-full flex items-center justify-center border border-white/20 transition cursor-pointer"
          >
            <X size={22} />
          </button>
          <img 
            src={lightboxImage} 
            alt="Enlarged documentation" 
            className="max-w-full max-h-[85vh] rounded-2xl object-contain border border-white/10 shadow-2xl animate-scale-up"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      {/* 2. Program Akademis Detail Inside Modal */}
      {activeProgramModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-3xl border border-gray-300 shadow-2xl overflow-hidden animate-scale-up text-left">
            <div className="bg-slate-50 px-6 py-5 border-b border-gray-200 flex items-center justify-between">
              <div>
                <span className="text-[9px] bg-indigo-50 text-indigo-700 font-extrabold tracking-widest px-2.5 py-1 rounded border border-indigo-100 uppercase">
                  Program Code: {activeProgramModal.program_code}
                </span>
                <h3 className="text-base sm:text-lg font-black text-gray-950 mt-1 leading-none">{activeProgramModal.program_name}</h3>
              </div>
              <button 
                onClick={() => setActiveProgramModal(null)}
                className="h-8 w-8 text-gray-500 hover:bg-slate-100 rounded-xl flex items-center justify-center transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block">Deskripsi Detail Program</span>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed mt-1.5 font-medium whitespace-pre-wrap">
                  {activeProgramModal.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                <div className="p-3.5 bg-slate-50 border border-gray-200 rounded-2xl">
                  <span className="text-[9px] font-bold text-gray-450 uppercase block tracking-wider">Estimasi Durasi</span>
                  <p className="text-sm font-extrabold text-indigo-700 mt-0.5">{activeProgramModal.duration} {activeProgramModal.duration_unit}</p>
                </div>

                <div className="p-3.5 bg-slate-50 border border-gray-200 rounded-2xl">
                  <span className="text-[9px] font-bold text-gray-450 uppercase block tracking-wider">Sertifikasi Kompetensi</span>
                  <p className="text-sm font-extrabold text-emerald-700 mt-0.5">TERSEDIA (RESMI)</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
              <button 
                onClick={() => setActiveProgramModal(null)}
                className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-gray-800 transition"
              >
                Tutup Detail
              </button>
              <Link 
                to="/register"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase px-5 py-2.5 rounded-xl border border-indigo-700 shadow-sm transition"
              >
                Enroll Program Ini
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 3. Published Article View Drawer Inside Modal */}
      {activeArticleModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl border border-gray-300 shadow-2xl overflow-hidden animate-scale-up text-left max-h-[90vh] flex flex-col">
            
            {/* Header */}
            <div className="bg-slate-50 px-6 py-5 border-b border-gray-200 flex items-center justify-between shrink-0">
              <div className="min-w-0 pr-4">
                <span className="text-[9px] bg-slate-900 text-white font-extrabold tracking-widest px-2.5 py-1 rounded uppercase mr-2">
                  {activeArticleModal.category}
                </span>
                <span className="text-[10px] font-bold text-gray-400">
                  Diterbitkan {new Date(activeArticleModal.created_at || Date.now()).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <h3 className="text-base sm:text-lg font-black text-gray-950 mt-1.5 truncate leading-tight">{activeArticleModal.title}</h3>
              </div>
              <button 
                onClick={() => setActiveArticleModal(null)}
                className="h-8 w-8 text-gray-505 hover:bg-slate-100 rounded-xl flex items-center justify-center transition shrink-0 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body Box */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {activeArticleModal.thumbnail && (
                <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-gray-250 bg-slate-50">
                  <img 
                    src={activeArticleModal.thumbnail} 
                    alt={activeArticleModal.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <p className="text-xs font-black text-indigo-700 tracking-wide uppercase">Ditulis Oleh Staff Akademik ({activeArticleModal.author || 'Admin'})</p>

              <div className="text-slate-700 text-xs sm:text-sm leading-relaxed font-semibold whitespace-pre-wrap prose prose-sm max-w-none">
                {activeArticleModal.content}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-50 px-6 py-4 border-t border-gray-100 flex items-center justify-between shrink-0">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{branding.name} Editorial</span>
              <button 
                onClick={() => setActiveArticleModal(null)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase px-5 py-2.5 rounded-xl border border-indigo-700"
              >
                Selesai Membaca
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

// Internal Highlight Icon indices helper
function AccordionIndexIcon({ size }: { size?: number }) {
  return (
    <div className="h-full w-full flex items-center justify-center text-xs font-black">
      💡
    </div>
  );
}
