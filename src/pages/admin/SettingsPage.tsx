import React, { useState, useEffect } from 'react';
import PortalLayout from '../../components/PortalLayout';
import { 
  Settings, 
  Save, 
  ShieldAlert, 
  CheckCircle2, 
  Globe, 
  Heart, 
  RefreshCw, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Sparkles, 
  Share2, 
  FileText, 
  Info, 
  HelpCircle,
  Eye
} from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'branding' | 'hero' | 'profile' | 'highlights' | 'whatsapp' | 'socials' | 'cta_footer' | 'system'>('branding');

  // BRANDING & BASIC INFO
  const [platformName, setPlatformName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  
  // HERO SETTINGS (Section 2)
  const [heroTitle, setHeroTitle] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [heroCtaLabel, setHeroCtaLabel] = useState('');
  const [heroCtaUrl, setHeroCtaUrl] = useState('');
  const [heroSecondaryLabel, setHeroSecondaryLabel] = useState('');
  const [heroSecondaryUrl, setHeroSecondaryUrl] = useState('');
  const [heroBannerMode, setHeroBannerMode] = useState<'slider' | 'single' | 'auto'>('auto');

  // ORGANIZATION PROFILE (Section 3)
  const [orgDescription, setOrgDescription] = useState('');
  const [orgVision, setOrgVision] = useState('');
  const [orgMission, setOrgMission] = useState('');
  const [orgHistory, setOrgHistory] = useState('');

  // WHY CHOOSE US HIGHLIGHTS (Section 4)
  const [highlight1Title, setHighlight1Title] = useState('');
  const [highlight1Desc, setHighlight1Desc] = useState('');
  const [highlight2Title, setHighlight2Title] = useState('');
  const [highlight2Desc, setHighlight2Desc] = useState('');
  const [highlight3Title, setHighlight3Title] = useState('');
  const [highlight3Desc, setHighlight3Desc] = useState('');
  const [highlight4Title, setHighlight4Title] = useState('');
  const [highlight4Desc, setHighlight4Desc] = useState('');
  const [highlight5Title, setHighlight5Title] = useState('');
  const [highlight5Desc, setHighlight5Desc] = useState('');
  const [highlight6Title, setHighlight6Title] = useState('');
  const [highlight6Desc, setHighlight6Desc] = useState('');

  // WHATSAPP MANAGEMENT (Section 5)
  const [primaryWhatsappNumber, setPrimaryWhatsappNumber] = useState('');
  const [primaryWhatsappLabel, setPrimaryWhatsappLabel] = useState('');
  const [primaryWhatsappMessage, setPrimaryWhatsappMessage] = useState('');
  const [whatsappAdminId, setWhatsappAdminId] = useState('');
  const [staffUsers, setStaffUsers] = useState<any[]>([]);

  // CONTACT MANAGEMENT (Section 6)
  const [orgAddress, setOrgAddress] = useState('');
  const [orgPhone, setOrgPhone] = useState('');
  const [contactCity, setContactCity] = useState('');
  const [contactPostalCode, setContactPostalCode] = useState('');
  const [contactCountry, setContactCountry] = useState('');

  // GOOGLE MAPS MANAGEMENT (Section 7)
  const [mapsEmbedUrl, setMapsEmbedUrl] = useState('');
  const [googleMapsPlaceName, setGoogleMapsPlaceName] = useState('');
  const [googleMapsLatitude, setGoogleMapsLatitude] = useState('');
  const [googleMapsLongitude, setGoogleMapsLongitude] = useState('');

  // SOCIAL MEDIA MANAGEMENT (Section 8)
  const [instagramUrl, setInstagramUrl] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [tiktokUrl, setTiktokUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [telegramUrl, setTelegramUrl] = useState('');

  // LANDING CTA MANAGEMENT (Section 9)
  const [ctaTitle, setCtaTitle] = useState('');
  const [ctaDescription, setCtaDescription] = useState('');
  const [ctaButtonLabel, setCtaButtonLabel] = useState('');
  const [ctaButtonUrl, setCtaButtonUrl] = useState('');

  // FOOTER MANAGEMENT (Section 10)
  const [footerAbout, setFooterAbout] = useState('');
  const [footerCopyright, setFooterCopyright] = useState('');
  const [footerNote, setFooterNote] = useState('');

  // SYSTEM SETTINGS
  const [registrationEnabled, setRegistrationEnabled] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchSettingsAndStaff = async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${localStorage.getItem('token')}` };
      
      // 1. Fetch system settings
      const res = await fetch('/api/settings', { headers });
      const data = await res.json();
      if (data.success) {
        const sm = data.data || data.settings || {};
        
        // Brand & global info
        setPlatformName(sm.platform_name || sm.org_name || '');
        setContactEmail(sm.contact_email || sm.org_email || '');
        
        // Hero setup
        setHeroTitle(sm.hero_title || sm.landing_hero_title || '');
        setHeroSubtitle(sm.hero_subtitle || sm.landing_hero_subtitle || '');
        setHeroCtaLabel(sm.hero_cta_label || 'Mulai Belajar Sekarang');
        setHeroCtaUrl(sm.hero_cta_url || '/register');
        setHeroSecondaryLabel(sm.hero_secondary_label || 'Lihat Program Akademis');
        setHeroSecondaryUrl(sm.hero_secondary_url || 'programs-section');
        setHeroBannerMode((sm.hero_banner_mode as any) || 'auto');

        // Profile setup
        setOrgDescription(sm.organization_description || sm.about_text || '');
        setOrgVision(sm.organization_vision || sm.about_vision || '');
        setOrgMission(sm.organization_mission || sm.about_mission || '');
        setOrgHistory(sm.organization_history || sm.about_history || '');

        // Highlights
        setHighlight1Title(sm.highlight_1_title || 'Kurikulum Internasional');
        setHighlight1Desc(sm.highlight_1_description || 'Materi ajar berstandar global dengan penyesuaian lokal untuk efektivitas tinggi.');
        setHighlight2Title(sm.highlight_2_title || 'Mentoring Personal 24/7');
        setHighlight2Desc(sm.highlight_2_description || 'Pendampingan belajar tanpa batas kapan pun dan di mana pun Anda membutuhkan bantuan.');
        setHighlight3Title(sm.highlight_3_title || 'Sertifikat Kompetensi Resmi');
        setHighlight3Desc(sm.highlight_3_description || 'Ujian berkala dengan sertifikasi kelulusan resmi berporos pada portfolio prestasi.');
        setHighlight4Title(sm.highlight_4_title || 'Kelas Kecil Interaktif');
        setHighlight4Desc(sm.highlight_4_description || 'Interaksi langsung yang intensif antar siswa dengan pengajar bersertifikat.');
        setHighlight5Title(sm.highlight_5_title || 'Jaringan Global Terintegrasi');
        setHighlight5Desc(sm.highlight_5_description || 'Kesempatan berjejaring dengan pelajar dari berbagai penjuru daerah dan institusi.');
        setHighlight6Title(sm.highlight_6_title || 'Materi Ajar Inovatif');
        setHighlight6Desc(sm.highlight_6_description || 'Akses digital ke bank materi modern yang terus diperbarui seiring perkembangan.');

        // WhatsApp CS Settings
        setPrimaryWhatsappNumber(sm.primary_whatsapp_number || sm.org_whatsapp || '');
        setPrimaryWhatsappLabel(sm.primary_whatsapp_label || 'Admin Pendaftaran');
        setPrimaryWhatsappMessage(sm.primary_whatsapp_message || 'Halo, saya ingin informasi program.');
        setWhatsappAdminId(sm.whatsapp_admin_id || '');

        // Contact Management
        setOrgAddress(sm.org_address || sm.contact_address || '');
        setOrgPhone(sm.org_phone || sm.contact_phone || '');
        setContactCity(sm.contact_city || 'Purwokerto');
        setContactPostalCode(sm.contact_postal_code || '53114');
        setContactCountry(sm.contact_country || 'Indonesia');

        // Google Maps Configuration
        setMapsEmbedUrl(sm.google_maps_embed_url || sm.maps_embed_url || '');
        setGoogleMapsPlaceName(sm.google_maps_place_name || '');
        setGoogleMapsLatitude(sm.google_maps_latitude || '');
        setGoogleMapsLongitude(sm.google_maps_longitude || '');

        // Social Media Settings
        setInstagramUrl(sm.instagram_url || sm.instagram || '');
        setFacebookUrl(sm.facebook_url || sm.facebook || '');
        setYoutubeUrl(sm.youtube_url || sm.youtube || '');
        setTiktokUrl(sm.tiktok_url || sm.tiktok || '');
        setLinkedinUrl(sm.linkedin_url || '');
        setTelegramUrl(sm.telegram_url || '');

        // Landing CTA Area
        setCtaTitle(sm.cta_title || 'Siap Memulai Petualangan Belajar Anda?');
        setCtaDescription(sm.cta_description || 'Gabung dengan ribuan siswa cerdas lainnya dan akselerasi karir masa depan Anda bersama program kami.');
        setCtaButtonLabel(sm.cta_button_label || 'Daftar Sekarang Juga');
        setCtaButtonUrl(sm.cta_button_url || '/register');

        // Footer block
        setFooterAbout(sm.footer_about || 'Platform belajar modern yang didesain mematangkan keterampilan berbahasa Inggris aktif dengan sistem terpadu.');
        setFooterCopyright(sm.footer_copyright || 'Seluruh Hak Cipta Dilindungi Undang-Undang.');
        setFooterNote(sm.footer_note || 'Binaan Resmi English Learning Ecosystem Global.');

        // General toggles
        setRegistrationEnabled(
          sm.registration_enabled === '1' || 
          sm.registration_enabled === 1 || 
          sm.registration_enabled === true
        );
        setMaintenanceMode(
          sm.maintenance_mode === '1' || 
          sm.maintenance_mode === 1 || 
          sm.maintenance_mode === true
        );
      }

      // 2. Fetch system staff/administrator users
      const usersRes = await fetch('/api/users', { headers });
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        if (Array.isArray(usersData)) {
          // Filter roles representing administrators or teachers who can act as WhatsApp CS
          const filtered = usersData.filter((u: any) => 
            u.role === 'ROLE_ADMIN' || u.role === 'ROLE_SUPER_ADMIN' || u.role === 'ROLE_TEACHER'
          );
          setStaffUsers(filtered);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettingsAndStaff();
  }, []);

  const handleSelectStaff = (userId: string) => {
    setWhatsappAdminId(userId);
    if (userId !== '' && userId !== 'custom') {
      const selected = staffUsers.find(u => String(u.id) === userId);
      if (selected) {
        // Automatically sync registered staff's whatsapp number
        setPrimaryWhatsappNumber(selected.whatsapp || '');
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');
    setErrorMsg('');
    
    const payload = {
      platform_name: platformName,
      org_name: platformName,
      contact_email: contactEmail,
      org_email: contactEmail,
      org_address: orgAddress,
      contact_address: orgAddress,
      org_phone: orgPhone,
      contact_phone: orgPhone,
      org_whatsapp: primaryWhatsappNumber,
      whatsapp_admin_id: whatsappAdminId,

      // Hero
      hero_title: heroTitle,
      hero_subtitle: heroSubtitle,
      hero_cta_label: heroCtaLabel,
      hero_cta_url: heroCtaUrl,
      hero_secondary_label: heroSecondaryLabel,
      hero_secondary_url: heroSecondaryUrl,
      hero_banner_mode: heroBannerMode,

      // Profile
      organization_description: orgDescription,
      about_text: orgDescription,
      organization_vision: orgVision,
      about_vision: orgVision,
      organization_mission: orgMission,
      about_mission: orgMission,
      organization_history: orgHistory,
      about_history: orgHistory,

      // Highlights
      highlight_1_title: highlight1Title,
      highlight_1_description: highlight1Desc,
      highlight_2_title: highlight2Title,
      highlight_2_description: highlight2Desc,
      highlight_3_title: highlight3Title,
      highlight_3_description: highlight3Desc,
      highlight_4_title: highlight4Title,
      highlight_4_description: highlight4Desc,
      highlight_5_title: highlight5Title,
      highlight_5_description: highlight5Desc,
      highlight_6_title: highlight6Title,
      highlight_6_description: highlight6Desc,

      // WhatsApp
      primary_whatsapp_number: primaryWhatsappNumber,
      primary_whatsapp_label: primaryWhatsappLabel,
      primary_whatsapp_message: primaryWhatsappMessage,

      // Contacts & Settings
      contact_city: contactCity,
      contact_postal_code: contactPostalCode,
      contact_country: contactCountry,

      // Socials
      instagram_url: instagramUrl,
      instagram: instagramUrl,
      facebook_url: facebookUrl,
      facebook: facebookUrl,
      youtube_url: youtubeUrl,
      youtube: youtubeUrl,
      tiktok_url: tiktokUrl,
      tiktok: tiktokUrl,
      linkedin_url: linkedinUrl,
      telegram_url: telegramUrl,

      // Maps
      google_maps_embed_url: mapsEmbedUrl,
      maps_embed_url: mapsEmbedUrl,
      google_maps_place_name: googleMapsPlaceName,
      google_maps_latitude: googleMapsLatitude,
      google_maps_longitude: googleMapsLongitude,

      // CTA Landing Management
      cta_title: ctaTitle,
      cta_description: ctaDescription,
      cta_button_label: ctaButtonLabel,
      cta_button_url: ctaButtonUrl,

      // Footer
      footer_about: footerAbout,
      footer_copyright: footerCopyright,
      footer_note: footerNote,

      // System Toggles
      registration_enabled: registrationEnabled ? 1 : 0,
      maintenance_mode: maintenanceMode ? 1 : 0
    };

    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setSaveStatus('success');
        setTimeout(() => setSaveStatus('idle'), 3500);
      } else {
        setSaveStatus('error');
        setErrorMsg(data.error || 'Gagal menyimpan konfigurasi.');
      }
    } catch (err) {
      setSaveStatus('error');
      setErrorMsg('Gagal menyambungkan ke server.');
    }
  };

  const tabsList = [
    { id: 'branding', label: 'Organization & Brand', icon: Globe },
    { id: 'hero', label: 'Hero Section Slider', icon: Sparkles },
    { id: 'profile', label: 'Profile (Vision & Mission)', icon: FileText },
    { id: 'highlights', label: 'Highlights List', icon: Heart },
    { id: 'whatsapp', label: 'WhatsApp CS Chat', icon: MessageSquare },
    { id: 'socials', label: 'Social Media URLs', icon: Share2 },
    { id: 'cta_footer', label: 'Bottom CTA & Footer', icon: Info },
    { id: 'system', label: 'System Toggles', icon: Settings },
  ] as const;

  return (
    <PortalLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-950 tracking-tight flex items-center gap-2">
          <Settings className="text-indigo-600 animate-spin-slow" size={26} /> Landing CMS Settings Panel
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Kendalikan 100% materi visual dan seksi landing page yang dinamis. Terapkan konfigurasi instan tanpa memodifikasi kode sumber platform.
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs font-bold text-gray-500">Memuat setelan sistem...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1 space-y-1 bg-white p-3 border border-gray-300 rounded-xl shadow-sm self-start">
            <span className="text-[10px] font-extrabold text-gray-400 block p-2 uppercase tracking-widest border-b mb-2">CMS Sections</span>
            {tabsList.map((t) => {
              const TabIcon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`w-full text-left inline-flex items-center gap-2 p-2.5 rounded-lg text-xs font-bold transition-all border ${
                    isActive 
                      ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm' 
                      : 'bg-transparent text-gray-600 border-transparent hover:bg-slate-50 hover:text-gray-900'
                  }`}
                >
                  <TabIcon size={14} className={isActive ? 'text-white' : 'text-indigo-500'} />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Form Content Area */}
          <div className="lg:col-span-3 bg-white p-6 sm:p-8 rounded-xl border border-gray-300 shadow-sm">
            
            {saveStatus === 'success' && (
              <div className="bg-emerald-50 text-emerald-800 text-xs font-extrabold border border-emerald-200 p-3 rounded-lg mb-6 flex items-center gap-2 shadow-sm animate-pulse">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" /> 
                Konfigurasi CMS berhasil disimpan dan terdistribusi langsung ke Landing Page publik!
              </div>
            )}
            {saveStatus === 'error' && (
              <div className="bg-rose-50 text-rose-800 text-xs font-extrabold border border-rose-200 p-3 rounded-lg mb-6 shadow-sm">
                Error Terdeteksi: {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
              
              {/* TAB: BRANDING & CONTACT */}
              {activeTab === 'branding' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-4 flex items-center gap-1.5">
                      <Globe size={16} /> Basic Brand & Organization Settings
                    </h3>
                    <p className="text-[11px] text-gray-500 mb-4">Grup variabel dasar identitas institusi dan alamat fisik operasional utama.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Nama Platform (Branding)</label>
                      <input
                        type="text"
                        value={platformName}
                        onChange={(e) => setPlatformName(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        placeholder="English Learning Ecosystem"
                      />
                      <p className="text-[10px] text-gray-400 mt-1">Dipakai di header navigasi, footer, dan dokumen sistem.</p>
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Email Narahubung Utama</label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        placeholder="info@englishlearning.com"
                      />
                      <p className="text-[10px] text-gray-400 mt-1">Dicetak di tajuk kontak dan digunakan untuk feedback sistem.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Alamat Kantor Pusat</label>
                      <textarea
                        value={orgAddress}
                        onChange={(e) => setOrgAddress(e.target.value)}
                        rows={3}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        placeholder="Jl. Jenderal Sudirman No. 123, Jakarta"
                      />
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Telepon Kantor / CS</label>
                        <input
                          type="text"
                          value={orgPhone}
                          onChange={(e) => setOrgPhone(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                          placeholder="+62215551234"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Kota Operasional</label>
                        <input
                          type="text"
                          value={contactCity}
                          onChange={(e) => setContactCity(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Kode Pos</label>
                      <input
                        type="text"
                        value={contactPostalCode}
                        onChange={(e) => setContactPostalCode(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Negara Domisili</label>
                      <input
                        type="text"
                        value={contactCountry}
                        onChange={(e) => setContactCountry(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: HERO SETTINGS */}
              {activeTab === 'hero' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-4 flex items-center gap-1.5">
                      <Sparkles size={16} /> Dynamic Hero Section Customizer
                    </h3>
                    <p className="text-[11px] text-gray-500 mb-4 font-semibold">Ubah display copywriting hero dan tentukan prioritas render background grafis.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Hero Main Title (Copywrite Banner)</label>
                      <input
                        type="text"
                        value={heroTitle}
                        onChange={(e) => setHeroTitle(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        placeholder="Accelerate Your English Mastery Today"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Hero Main Subtitle</label>
                      <textarea
                        value={heroSubtitle}
                        onChange={(e) => setHeroSubtitle(e.target.value)}
                        rows={3}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        placeholder="Sistem mentoring terpadu dengan modul materi komprehensif..."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Hero Primary CTA Label</label>
                      <input
                        type="text"
                        value={heroCtaLabel}
                        onChange={(e) => setHeroCtaLabel(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="Mulai Belajar Sekarang"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Hero Primary CTA Destination URL</label>
                      <input
                        type="text"
                        value={heroCtaUrl}
                        onChange={(e) => setHeroCtaUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="/register"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Hero Secondary Button Label</label>
                      <input
                        type="text"
                        value={heroSecondaryLabel}
                        onChange={(e) => setHeroSecondaryLabel(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="Lihat Program"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Hero Secondary URL / Element ID Anchor</label>
                      <input
                        type="text"
                        value={heroSecondaryUrl}
                        onChange={(e) => setHeroSecondaryUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="programs-section"
                      />
                      <p className="text-[10px] text-gray-400 mt-1">Ketik nama elemen (konten tanpa tag #) untuk scrolling otomatis, atau ganti link path (seperti /program).</p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border border-gray-200 rounded-xl mt-4">
                    <label className="text-[10px] font-extrabold text-indigo-700 uppercase block tracking-wider mb-2">Background Banner Render Mode</label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['slider', 'single', 'auto'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setHeroBannerMode(mode)}
                          className={`p-3 rounded-lg border text-xs font-bold uppercase transition flex flex-col items-center justify-center gap-1 ${
                            heroBannerMode === mode
                              ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                              : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          <span className="tracking-wide font-black">{mode}</span>
                          <span className="text-[9px] lowercase opacity-80 text-center">
                            {mode === 'slider' && 'Gunakan slider dari galeri BANNER'}
                            {mode === 'single' && 'Pakai static copywriting utama'}
                            {mode === 'auto' && 'Deteksi otomatis ketersediaan banner'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: ORGANIZATION PROFILE */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-4 flex items-center gap-1.5">
                      <FileText size={16} /> Organization Profile Content Manager
                    </h3>
                    <p className="text-[11px] text-gray-500 mb-4 font-semibold">Tentukan narasi seputar visi, misi, deskripsi profil, dan sejarah perkembangan lembaga.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Profil Penjelasan Singkat (About Deskripsi)</label>
                      <textarea
                        value={orgDescription}
                        onChange={(e) => setOrgDescription(e.target.value)}
                        rows={4}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        placeholder="Kami adalah ekosistem terpadu..."
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Visi Organisasi</label>
                        <textarea
                          value={orgVision}
                          onChange={(e) => setOrgVision(e.target.value)}
                          rows={3}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="Melahirkan talenta unggul berbekal sertifikasi..."
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Misi Organisasi</label>
                        <textarea
                          value={orgMission}
                          onChange={(e) => setOrgMission(e.target.value)}
                          rows={3}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="Menyelenggarakan program akademis, mentoring..."
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Sejarah Lembaga / Narasi Tambahan</label>
                      <textarea
                        value={orgHistory}
                        onChange={(e) => setOrgHistory(e.target.value)}
                        rows={3}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="Didirikan tahun 2026 sebagai pioneer platform..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: HIGHLIGHTS LIST */}
              {activeTab === 'highlights' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-4 flex items-center gap-1.5">
                      <Heart size={16} /> Key Highlight Grid Items (Why Choose Us)
                    </h3>
                    <p className="text-[11px] text-gray-500 mb-4 font-semibold">Tentukan 6 pilar keunggulan utama yang akan diposting di seksi "Mengapa Siswa Memilih Kami" pada landing page publik.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Item 1 */}
                    <div className="p-4 bg-slate-50 border border-gray-200 rounded-xl space-y-3">
                      <span className="text-[10px] font-black text-indigo-700 block uppercase tracking-wider">Highlight Pilar 1</span>
                      <input
                        type="text"
                        value={highlight1Title}
                        onChange={(e) => setHighlight1Title(e.target.value)}
                        className="w-full text-xs font-bold text-gray-750 bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Judul Pilar"
                      />
                      <textarea
                        value={highlight1Desc}
                        onChange={(e) => setHighlight1Desc(e.target.value)}
                        rows={2}
                        className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Deskripsi Pilar"
                      />
                    </div>

                    {/* Item 2 */}
                    <div className="p-4 bg-slate-50 border border-gray-200 rounded-xl space-y-3">
                      <span className="text-[10px] font-black text-indigo-700 block uppercase tracking-wider">Highlight Pilar 2</span>
                      <input
                        type="text"
                        value={highlight2Title}
                        onChange={(e) => setHighlight2Title(e.target.value)}
                        className="w-full text-xs font-bold text-gray-750 bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Judul Pilar"
                      />
                      <textarea
                        value={highlight2Desc}
                        onChange={(e) => setHighlight2Desc(e.target.value)}
                        rows={2}
                        className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Deskripsi Pilar"
                      />
                    </div>

                    {/* Item 3 */}
                    <div className="p-4 bg-slate-50 border border-gray-200 rounded-xl space-y-3">
                      <span className="text-[10px] font-black text-indigo-700 block uppercase tracking-wider">Highlight Pilar 3</span>
                      <input
                        type="text"
                        value={highlight3Title}
                        onChange={(e) => setHighlight3Title(e.target.value)}
                        className="w-full text-xs font-bold text-gray-750 bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Judul Pilar"
                      />
                      <textarea
                        value={highlight3Desc}
                        onChange={(e) => setHighlight3Desc(e.target.value)}
                        rows={2}
                        className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Deskripsi Pilar"
                      />
                    </div>

                    {/* Item 4 */}
                    <div className="p-4 bg-slate-50 border border-gray-200 rounded-xl space-y-3">
                      <span className="text-[10px] font-black text-indigo-700 block uppercase tracking-wider">Highlight Pilar 4</span>
                      <input
                        type="text"
                        value={highlight4Title}
                        onChange={(e) => setHighlight4Title(e.target.value)}
                        className="w-full text-xs font-bold text-gray-750 bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Judul Pilar"
                      />
                      <textarea
                        value={highlight4Desc}
                        onChange={(e) => setHighlight4Desc(e.target.value)}
                        rows={2}
                        className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Deskripsi Pilar"
                      />
                    </div>

                    {/* Item 5 */}
                    <div className="p-4 bg-slate-50 border border-gray-200 rounded-xl space-y-3">
                      <span className="text-[10px] font-black text-indigo-700 block uppercase tracking-wider">Highlight Pilar 5</span>
                      <input
                        type="text"
                        value={highlight5Title}
                        onChange={(e) => setHighlight5Title(e.target.value)}
                        className="w-full text-xs font-bold text-gray-750 bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Judul Pilar"
                      />
                      <textarea
                        value={highlight5Desc}
                        onChange={(e) => setHighlight5Desc(e.target.value)}
                        rows={2}
                        className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Deskripsi Pilar"
                      />
                    </div>

                    {/* Item 6 */}
                    <div className="p-4 bg-slate-50 border border-gray-200 rounded-xl space-y-3">
                      <span className="text-[10px] font-black text-indigo-700 block uppercase tracking-wider">Highlight Pilar 6</span>
                      <input
                        type="text"
                        value={highlight6Title}
                        onChange={(e) => setHighlight6Title(e.target.value)}
                        className="w-full text-xs font-bold text-gray-750 bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Judul Pilar"
                      />
                      <textarea
                        value={highlight6Desc}
                        onChange={(e) => setHighlight6Desc(e.target.value)}
                        rows={2}
                        className="w-full text-xs bg-white border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder="Deskripsi Pilar"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: WHATSAPP MANAGEMENT */}
              {activeTab === 'whatsapp' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-4 flex items-center gap-1.5">
                      <MessageSquare size={16} /> WhatsApp CS & Hotline Coordinator Management
                    </h3>
                    <p className="text-[11px] text-gray-500 mb-4 font-semibold">Tentukan nomor WhatsApp aktif pendaftaran. Seluruh CTA WhatsApp di landing page akan terarah ke nomor ini secara instan.</p>
                  </div>

                  <div className="p-5 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-4">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Sinkronisasi Admin Penanggung Jawab WhatsApp</label>
                      <select
                        value={whatsappAdminId}
                        onChange={(e) => handleSelectStaff(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 bg-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                      >
                        <option value="">-- Pilih Akun Admin / Guru Terdaftar --</option>
                        {staffUsers.map((u) => (
                          <option key={u.id} value={String(u.id)}>
                            {u.full_name} ({u.role.replace('ROLE_', '')}) - {u.whatsapp || 'No WhatsApp'}
                          </option>
                        ))}
                        <option value="custom">Input Nomor WhatsApp Manual (Kustom)</option>
                      </select>
                      <p className="text-[10px] text-gray-400 mt-1">Mengambil data nomor WhatsApp terdaftar dari role Administrator atau Guru.</p>
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Nomor HP WhatsApp Chat (Aktif)</label>
                      <input
                        type="text"
                        value={primaryWhatsappNumber}
                        onChange={(e) => setPrimaryWhatsappNumber(e.target.value)}
                        disabled={whatsappAdminId !== '' && whatsappAdminId !== 'custom'}
                        className="w-full text-xs font-bold text-gray-750 border border-gray-300 rounded-lg p-3 bg-white disabled:bg-gray-100 focus:outline-none"
                        placeholder="6281234567890"
                      />
                      <p className="text-[10px] text-gray-400 mt-1">Gunakan format angka berawal kode negara murni tanpa spasi/simbol (contoh: 6281234567890).</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">WhatsApp Button Label Text</label>
                        <input
                          type="text"
                          value={primaryWhatsappLabel}
                          onChange={(e) => setPrimaryWhatsappLabel(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="Hubungi CS Siaga"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Pre-filled Chat Message (Pesan Pembuka)</label>
                        <input
                          type="text"
                          value={primaryWhatsappMessage}
                          onChange={(e) => setPrimaryWhatsappMessage(e.target.value)}
                          className="w-full text-xs font-bold text-gray-750 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="Halo, saya ingin informasi program belajar."
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-xl">
                    <span className="text-[10px] font-extrabold text-emerald-800 block uppercase tracking-wider mb-1">Live Generated Link Preview:</span>
                    <a 
                      href={`https://wa.me/${primaryWhatsappNumber}?text=${encodeURIComponent(primaryWhatsappMessage)}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-xs font-bold text-emerald-700 underline truncate block max-w-lg hover:text-emerald-900"
                    >
                      https://wa.me/{primaryWhatsappNumber}?text={encodeURIComponent(primaryWhatsappMessage).substring(0, 50)}...
                    </a>
                  </div>
                </div>
              )}

              {/* TAB: SOCIALS */}
              {activeTab === 'socials' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-4 flex items-center gap-1.5">
                      <Share2 size={16} /> Social Media Links Manager
                    </h3>
                    <p className="text-[11px] text-gray-500 mb-4 font-semibold">Tautkan akun jejaring sosial resmi untuk dicetak secara rapi pada footer dan seksi kontak landing page.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Instagram URL</label>
                      <input
                        type="url"
                        value={instagramUrl}
                        onChange={(e) => setInstagramUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="https://instagram.com/username"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Facebook URL</label>
                      <input
                        type="url"
                        value={facebookUrl}
                        onChange={(e) => setFacebookUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="https://facebook.com/username"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">YouTube Channel URL</label>
                      <input
                        type="url"
                        value={youtubeUrl}
                        onChange={(e) => setYoutubeUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="https://youtube.com/@channel"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">TikTok Profile URL</label>
                      <input
                        type="url"
                        value={tiktokUrl}
                        onChange={(e) => setTiktokUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="https://tiktok.com/@username"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">LinkedIn Page URL</label>
                      <input
                        type="url"
                        value={linkedinUrl}
                        onChange={(e) => setLinkedinUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="https://linkedin.com/company/username"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Telegram Group / Chat URL</label>
                      <input
                        type="url"
                        value={telegramUrl}
                        onChange={(e) => setTelegramUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="https://t.me/username"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: GOOGLE MAPS & LOCATION DETAILS */}
              {activeTab === 'cta_footer' && (
                <div className="space-y-6">
                  {/* BOTTOM CTA AREA */}
                  <div>
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-4 flex items-center gap-1.5">
                      <Sparkles size={16} /> Bottom Call-To-Action (CTA) Area
                    </h3>
                    <p className="text-[11px] text-gray-500 mb-4 font-semibold">Ubah seksi penutup sebelum FAQ untuk memotivasi calon siswa melakukan pendaftaran.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">CTA Section Heading</label>
                      <input
                        type="text"
                        value={ctaTitle}
                        onChange={(e) => setCtaTitle(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="Siap Memulai Petualangan Belajar Anda?"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">CTA Description</label>
                      <textarea
                        value={ctaDescription}
                        onChange={(e) => setCtaDescription(e.target.value)}
                        rows={2}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="Gabung dengan ribuan siswa cerdas lainnya..."
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">CTA Button Label</label>
                        <input
                          type="text"
                          value={ctaButtonLabel}
                          onChange={(e) => setCtaButtonLabel(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="Daftar Sekarang Juga"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">CTA Button URL</label>
                        <input
                          type="text"
                          value={ctaButtonUrl}
                          onChange={(e) => setCtaButtonUrl(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="/register"
                        />
                      </div>
                    </div>
                  </div>

                  {/* GOOGLE MAPS AREA */}
                  <div className="pt-6 border-t space-y-4">
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-2 flex items-center gap-1.5">
                      <MapPin size={16} /> Google Maps Coordinates & Embed Links
                    </h3>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Google Maps Embed URL (Iframe `src` link)</label>
                      <input
                        type="text"
                        value={mapsEmbedUrl}
                        onChange={(e) => setMapsEmbedUrl(e.target.value)}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        placeholder="https://www.google.com/maps/embed?pb=..."
                      />
                      <p className="text-[10px] text-gray-400 mt-1">Sematkan peta via menu Share &gt; Embed Map di Google Maps browser, lalu salin URL murni di dalam atribut `src`.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Place Display Name</label>
                        <input
                          type="text"
                          value={googleMapsPlaceName}
                          onChange={(e) => setGoogleMapsPlaceName(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="English Learning Ecosystem Hub"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Latitude (Fallback GPS)</label>
                        <input
                          type="text"
                          value={googleMapsLatitude}
                          onChange={(e) => setGoogleMapsLatitude(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="-6.2000"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Longitude (Fallback GPS)</label>
                        <input
                          type="text"
                          value={googleMapsLongitude}
                          onChange={(e) => setGoogleMapsLongitude(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="106.8166"
                        />
                      </div>
                    </div>

                    {mapsEmbedUrl && (
                      <div className="mt-4 border border-gray-300 rounded-xl p-3 bg-slate-50">
                        <span className="text-[10px] font-extrabold text-gray-400 block mb-2 uppercase tracking-wide">Live Preview Lokasi Peta (Google Maps)</span>
                        <div className="h-44 rounded-lg overflow-hidden border border-gray-200">
                          <iframe
                            src={mapsEmbedUrl}
                            title="Google Maps Location Preview"
                            className="w-full h-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* FOOTER AREA */}
                  <div className="pt-6 border-t space-y-4">
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-2 flex items-center gap-1.5">
                      <FileText size={16} /> Footer Branding & Notes
                    </h3>

                    <div>
                      <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Footer About Text</label>
                      <textarea
                        value={footerAbout}
                        onChange={(e) => setFooterAbout(e.target.value)}
                        rows={3}
                        className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                        placeholder="Solusi ekosistem belajar digital pertama..."
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Copyright Disclaimer</label>
                        <input
                          type="text"
                          value={footerCopyright}
                          onChange={(e) => setFooterCopyright(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="Seluruh Hak Cipta Dilindungi Undang-Undang."
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-2">Footer Special Compliance/Binaan Note</label>
                        <input
                          type="text"
                          value={footerNote}
                          onChange={(e) => setFooterNote(e.target.value)}
                          className="w-full text-xs font-bold text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none"
                          placeholder="Binaan Resmi Indonesia English Learning Platform."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: SYSTEM TOGGLES (REGISTRATION & MAINTENANCE) */}
              {activeTab === 'system' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-indigo-700 uppercase tracking-widest border-b pb-2 mb-4 flex items-center gap-1.5">
                      <ShieldAlert size={16} /> Advanced System Controls & General Toggles
                    </h3>
                    <p className="text-[11px] text-gray-500 mb-4 font-semibold">Tentukan behavior registrasi siswa publik dan mode pemeliharaan database secara real-time.</p>
                  </div>

                  <div className="border border-gray-255 rounded-xl p-4 bg-slate-50 space-y-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-xs font-extrabold text-gray-900 uppercase">Aktivasi Registrasi Siswa Baru</h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">Mengizinkan halaman pendaftaran bebas diakses publik untuk murid atau wali murid baru.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setRegistrationEnabled(!registrationEnabled)}
                        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          registrationEnabled ? 'bg-indigo-600' : 'bg-gray-200'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                            registrationEnabled ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-start justify-between gap-4 border-t pt-4">
                      <div>
                        <h4 className="text-xs font-extrabold text-red-655 uppercase flex items-center gap-1">
                          <ShieldAlert size={14} className="text-red-500" /> Mode Pemeliharaan Sistem (Maintenance Mode)
                        </h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">Memblokir akses admin portal untuk seluruh peran non-SUPER_ADMIN saat audit database berlangsung.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMaintenanceMode(!maintenanceMode)}
                        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          maintenanceMode ? 'bg-amber-500' : 'bg-gray-200'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                            maintenanceMode ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Actions Footer */}
              <div className="border-t pt-6 flex justify-between items-center gap-4">
                <button
                  type="button"
                  onClick={fetchSettingsAndStaff}
                  className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-indigo-600 hover:text-indigo-800 uppercase tracking-widest bg-indigo-50 hover:bg-indigo-100 px-3 py-2 border border-indigo-100 rounded-lg transition"
                >
                  <RefreshCw size={11} /> Reset / Reload Fields
                </button>
                <button
                  type="submit"
                  disabled={saveStatus === 'saving'}
                  className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white px-5 py-2.5 text-xs font-black rounded-lg shadow-sm font-sans tracking-widest uppercase border border-indigo-700 transition"
                >
                  <Save size={14} /> {saveStatus === 'saving' ? 'Menyimpan...' : 'Simpan Semua Perubahan'}
                </button>
              </div>
            </form>
          </div>

        </div>
      )}
    </PortalLayout>
  );
}
