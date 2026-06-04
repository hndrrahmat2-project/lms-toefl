import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import { 
  Users, CheckCircle, AlertCircle, Shield, ArrowRight, UserCheck, 
  HelpCircle, CreditCard, BookOpen, Layers, 
  FileCheck, ShieldAlert, Award, Calendar, CheckSquare, Sparkles, DollarSign
} from 'lucide-react';

export default function AdminDashboard() {
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Dashboard & Statistics States
  const [adminData, setAdminData] = useState<any>({
    total: 0,
    completed: 0,
    incomplete: 0,
    verified: 0,
    pending: 0,
    byRole: {},
    recent: []
  });

  const [stats, setStats] = useState<any>({
    users: { total: 0 },
    programs: { total: 0 },
    packages: { total: 0 },
    enrollments: { total: 0, active: 0, pending: 0, completed: 0, cancelled: 0 },
    classes: { total: 0, active: 0 },
    subscriptions: { total: 0, active: 0, expired: 0, pending: 0 },
    payments: { total: 0, paid: 0, pending: 0, rejected: 0, revenue: 0 },
    cms: { articles: 0, gallery: 0, testimonials: 0, faqs: 0 }
  });

  const [contentStats, setContentStats] = useState<any>({
    articlesCount: 0,
    galleryCount: 0,
    testimonialsCount: 0,
    faqsCount: 0,
    publishedCount: 0,
    draftCount: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        // User Identity
        const resProfile = await fetch('/api/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const profileData = await resProfile.json();
        setUserProfile(profileData);

        // Directory admin data (byRole, list of recent registrations)
        const resAdmin = await fetch('/api/admin/dashboard');
        const adminDataJson = await resAdmin.json();
        setAdminData(adminDataJson);

        // Core MVP unified dashboard statistics
        const resStats = await fetch('/api/dashboard/statistics');
        const statsJson = await resStats.json();
        if (statsJson.success) {
          setStats(statsJson.data);
        }

        // CMS statistics
        const resCms = await fetch('/api/content/statistics');
        const cmsDataJson = await resCms.json();
        if (cmsDataJson.success) {
          setContentStats(cmsDataJson.statistics);
        }
      } catch (err) {
        console.error("Error loading dashboard metrics:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ROLE_SUPER_ADMIN': return 'bg-red-100 text-red-800 border-red-200';
      case 'ROLE_OWNER': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'ROLE_TEACHER': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'ROLE_STUDENT': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'ROLE_PARENT': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRoleLabel = (role: string) => {
    if (!role) return '';
    return role.replace('ROLE_', '');
  };

  if (loading) {
    return (
      <PortalLayout>
        <div className="py-32 text-center text-xs font-bold text-gray-500 uppercase tracking-widest animate-pulse">
           Mengumpulkan Metrik Ekosistem Kursus...
        </div>
      </PortalLayout>
    );
  }

  const role = userProfile?.user?.role || 'ROLE_STUDENT';

  // 1. Dashboard Render - SUPER ADMIN
  const renderSuperAdminDashboard = () => {
    const vitalSigns = [
      { title: 'Total Users', value: adminData.total, icon: Users, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
      { title: 'Completed Profile', value: adminData.completed, icon: CheckCircle, color: 'text-green-600 bg-green-50 border-green-200' },
      { title: 'Pending Audit', value: adminData.pending, icon: UserCheck, color: 'text-red-600 bg-red-50 border-red-200' },
      { title: 'Academic Classes', value: stats.classes.total, icon: Award, color: 'text-amber-600 bg-amber-50 border-amber-200' },
    ];

    return (
      <div className="space-y-8 animate-fade-in">
        {/* Dynamic Vital Signs */}
        <div>
          <h2 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-4">Core Directory Vital Signs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {vitalSigns.map(v => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bg-white p-5 rounded-xl border border-gray-300 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">{v.title}</span>
                    <span className="text-2xl font-black text-gray-950 block mt-1 tracking-tight">{v.value}</span>
                  </div>
                  <div className={`p-3 rounded-full border ${v.color}`}>
                    <Icon size={18} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Roles & Recent registrations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Roles Ratio */}
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4 flex items-center gap-1.5">
                <Shield size={14} /> User Directory breakdown
              </h3>
              <div className="space-y-4">
                {['ROLE_SUPER_ADMIN', 'ROLE_OWNER', 'ROLE_TEACHER', 'ROLE_STUDENT', 'ROLE_PARENT'].map((roleKey) => {
                  const count = adminData.byRole[roleKey] || 0;
                  const ratio = adminData.total > 0 ? (count / adminData.total) * 100 : 0;
                  return (
                    <div key={roleKey} className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className={`px-2 py-0.5 text-[9px] font-extrabold rounded border uppercase ${getRoleColor(roleKey)}`}>
                          {getRoleLabel(roleKey)}
                        </span>
                        <span className="text-xs font-black text-gray-700">{count}</span>
                      </div>
                      <div className="w-full bg-gray-200 h-1 rounded-full mt-2 overflow-hidden">
                        <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${ratio}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recent Registrations table */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-300 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b pb-3 mb-4">
                <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest flex items-center gap-1.5">
                  Recent Registrants queue
                </h3>
                <Link to="/app/users" className="text-xs font-extrabold text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5">
                  Open User list <ArrowRight size={12} />
                </Link>
              </div>

              <div className="overflow-x-auto">
                {adminData.recent?.length > 0 ? (
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-gray-200 text-gray-400 font-bold uppercase pb-2">
                        <th className="pb-2">FullName</th>
                        <th className="pb-2">System Role</th>
                        <th className="pb-2 text-center">Completion</th>
                        <th className="pb-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {adminData.recent.slice(0, 5).map((user: any) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="py-2.5">
                            <div className="font-extrabold text-gray-950">{user.full_name}</div>
                            <div className="text-gray-400 text-[10px]">{user.email}</div>
                          </td>
                          <td className="py-2.5">
                            <span className={`px-2 py-0.5 text-[9px] font-bold rounded border uppercase ${getRoleColor(user.role)}`}>
                              {getRoleLabel(user.role)}
                            </span>
                          </td>
                          <td className="py-2.5 text-center font-mono font-bold text-indigo-600">
                            {user.profile_completion_percentage}%
                          </td>
                          <td className="py-2.5 text-right">
                            <Link to={`/app/users/${user.id}`} className="text-indigo-600 hover:text-indigo-800 font-bold">
                              Inspect Details
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-gray-500 text-xs py-8 text-center">No registrants found.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Module Sub-section indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl border border-gray-300 shadow-sm">
            <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-3">Academic metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Active Programs</span>
                <span className="text-sm font-black text-gray-950">{stats.programs.total}</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Total Classes</span>
                <span className="text-sm font-black text-gray-950">{stats.classes.total}</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Students Enrolled</span>
                <span className="text-sm font-black text-indigo-600">{stats.enrollments.total}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-300 shadow-sm">
            <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-3">Membership status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Offering Packages</span>
                <span className="text-sm font-black text-gray-950">{stats.packages.total}</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Active Subscribers</span>
                <span className="text-sm font-black text-emerald-600">{stats.subscriptions.active}</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Subscriptions Expired</span>
                <span className="text-sm font-black text-rose-600">{stats.subscriptions.expired}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-300 shadow-sm">
            <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-3">Landing CMS health</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Published Articles</span>
                <span className="text-sm font-black text-gray-950">{contentStats.articlesCount}</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Documentation Gallery</span>
                <span className="text-sm font-black text-gray-950">{contentStats.galleryCount}</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border">
                <span className="text-xs font-semibold text-gray-600">Live Testimonials</span>
                <span className="text-sm font-black text-emerald-600">{contentStats.testimonialsCount}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 2. Dashboard Render - OWNER (Revenue and Audits focus)
  const renderOwnerDashboard = () => {
    return (
      <div className="space-y-8 animate-fade-in">
        {/* Business and revenue top bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 text-emerald-100">
              <DollarSign size={54} />
            </div>
            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">Total Realized Revenue</span>
            <span className="text-3xl font-black text-gray-950 mt-1 block tracking-tight">
              Rp {stats.payments.revenue.toLocaleString()}
            </span>
            <p className="text-[10px] text-emerald-600 font-bold mt-2">✓ Verified via paid student subscriptions</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm">
            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">Active Memberships</span>
            <span className="text-3xl font-black text-indigo-600 mt-1 block tracking-tight">
              {stats.subscriptions.active}
            </span>
            <p className="text-[10px] text-gray-500 font-medium mt-2">Daftar murid aktif dalam siklus paket kurikulum.</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm">
            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">Awaiting payment verification</span>
            <span className="text-3xl font-black text-amber-600 mt-1 block tracking-tight">
              {stats.payments.pending}
            </span>
            <p className="text-[10px] text-amber-600 font-bold mt-2">⚠ Membutuhkan verifikasi bukti transfer loket.</p>
          </div>
        </div>

        {/* Business analytics split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm">
            <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4">
              Subscription Performance
            </h3>
            <div className="space-y-4">
              <div className="p-3 bg-gray-50 border rounded-lg flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-gray-800">Active Plans</span>
                  <p className="text-[10px] text-gray-400 mt-0.5">Siswa mendapatkan pengajaran aktif</p>
                </div>
                <span className="text-base font-black text-emerald-600">{stats.subscriptions.active}</span>
              </div>

              <div className="p-3 bg-gray-50 border rounded-lg flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-gray-800">Pending Plans</span>
                  <p className="text-[10px] text-gray-400 mt-0.5">Menunggu pendaftaran lunas</p>
                </div>
                <span className="text-base font-black text-amber-600">{stats.subscriptions.pending}</span>
              </div>

              <div className="p-3 bg-gray-50 border rounded-lg flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-gray-800">Expired Plans</span>
                  <p className="text-[10px] text-gray-400 mt-0.5">Masa lisensi belajar habis</p>
                </div>
                <span className="text-base font-black text-rose-600">{stats.subscriptions.expired}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4">
                Operational Highlights
              </h3>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="p-4 bg-gray-50 border rounded-xl text-center">
                  <span className="text-3xl font-black text-gray-900 block">{stats.programs.total}</span>
                  <span className="text-[10px] uppercase text-gray-400 tracking-wider font-extrabold mt-1 block">Active Programs</span>
                </div>
                <div className="p-4 bg-gray-50 border rounded-xl text-center">
                  <span className="text-3xl font-black text-gray-900 block">{stats.classes.total}</span>
                  <span className="text-[10px] uppercase text-gray-400 tracking-wider font-extrabold mt-1 block">Classes Running</span>
                </div>
                <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl text-center col-span-2">
                  <span className="text-2xl font-black text-indigo-700 block">Rp {stats.payments.revenue.toLocaleString()}</span>
                  <span className="text-[10px] uppercase text-indigo-500 tracking-wider font-extrabold mt-1 block">Verified Invoices ({stats.payments.paid} Lunas)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 3. Dashboard Render - TEACHER (Teaching scheduler and students progress)
  const renderTeacherDashboard = () => {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-2 gp-6 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm">
            <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4 flex items-center gap-1.5">
              <Award size={14} /> Assigned Academic Classes
            </h3>
            <p className="text-xs text-gray-500 mb-4">Berikut daftar kelas mengajar aktif Anda pada periode ini:</p>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg flex justify-between items-center">
                <div>
                  <span className="font-extrabold text-gray-900 text-xs">IELTS Booster Weekend</span>
                  <p className="text-[10px] text-gray-400 font-mono mt-0.5">Code: CLS-001 • Room Standard</p>
                </div>
                <span className="text-[10px] bg-indigo-50 border border-indigo-200 text-indigo-600 p-1.5 px-3 rounded font-bold uppercase tracking-wider">
                  Active • Limit 20
                </span>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg flex justify-between items-center">
                <div>
                  <span className="font-extrabold text-gray-900 text-xs">Conversational English Starter</span>
                  <p className="text-[10px] text-gray-400 font-mono mt-0.5">Code: CLS-002 • Room Kids</p>
                </div>
                <span className="text-[10px] bg-indigo-50 border border-indigo-200 text-indigo-600 p-1.5 px-3 rounded font-bold uppercase tracking-wider">
                  Active • Limit 15
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm">
            <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4">
              Academic Announcement Desk
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                <span className="text-[9px] bg-indigo-600 text-white font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase">Dinas Info</span>
                <h4 className="text-xs font-extrabold text-gray-900 mt-1.5">Rapat Evaluasi Audit Kurikulum V1.0</h4>
                <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
                  Menyambut peluncuran modul baru, semua pengajar diinstruksikan meneliti pagu siswa di masing-masing kelas.
                </p>
              </div>

              <div className="p-3 bg-gray-50 border rounded-lg">
                <span className="text-[9px] bg-gray-600 text-white font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase">Schedule</span>
                <h4 className="text-xs font-extrabold text-gray-900 mt-1.5">Verifikasi Profil Siswa Baru</h4>
                <p className="text-[10px] text-gray-500 mt-0.5">
                  Harap semua guru pengajar menyebarkan tautan Profile Wizard untuk diisi wali murid sesegera mungkin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 4. Dashboard Render - STUDENT (Your enrollment progress, course active cards, billing invoices)
  const renderStudentDashboard = () => {
    return (
      <div className="space-y-8 animate-fade-in">
        {/* Course progress info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm col-span-1 md:col-span-2">
            <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4">
              Silabus & Program Tersedia
            </h3>
            <p className="text-xs text-gray-500 mb-4">Program andalan yang dapat Anda daftarkan sekarang juga:</p>
            
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg flex flex-col md:flex-row md:items-center md:justify-between justify-between gap-4">
                <div>
                  <h4 className="font-extrabold text-gray-950 text-sm">General English Mastery (A1 - C2)</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Program lengkap kosa kata, percakapan, tatanan bahasa, serta evaluasi komprehensif.</p>
                </div>
                <Link to="/app/programs" className="text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 py-2 px-4 rounded-md tracking-wider border border-indigo-700 whitespace-nowrap uppercase">
                  Lihat Katalog
                </Link>
              </div>

              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg flex flex-col md:flex-row md:items-center md:justify-between justify-between gap-4">
                <div>
                  <h4 className="font-extrabold text-gray-950 text-sm">Professional TOEFL Preparation Program</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Membantu pencapaian target skor TOEFL iBT & ITP dengan teknik pengerjaan efisien.</p>
                </div>
                <Link to="/app/programs" className="text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 py-2 px-4 rounded-md tracking-wider border border-indigo-700 whitespace-nowrap uppercase">
                  Lihat Katalog
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4">
                Your License Info
              </h3>
              <div className="text-center py-6">
                <Layers className="mx-auto text-indigo-500 mb-2" size={32} />
                <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Masa Registrasi Belajar</span>
                <span className="text-base font-extrabold text-gray-950 block mt-1">Daftar Pendaftaran Aktif</span>
                <p className="text-xs text-gray-500 mt-2">
                  Setelah melakukan registrasi profil lengkap, Anda dapat melunasi tagihan langganan atau menghubungi loket akademik.
                </p>
              </div>
            </div>

            <Link
              to="/profile-wizard"
              className="text-center text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 p-2.5 rounded-lg transition"
            >
              Update Informasi Onboarding
            </Link>
          </div>
        </div>
      </div>
    );
  };

  // 5. Dashboard Render - PARENT (Billing summaries and children support)
  const renderParentDashboard = () => {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm">
            <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4">
              Layanan Administrasi Wali (Parent Portal)
            </h3>
            <p className="text-xs text-gray-500 mb-4 font-medium leading-relaxed">
              Selamat datang di portal orang tua murid. Melalui dashboard ini Anda dapat mendampingi pendaftaran program anak, melunasi invoice iuran bulanan, serta mendapatkan bimbingan akademis terpadu.
            </p>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-[10px] uppercase text-gray-400 block font-bold">Langkah Pembayaran iuran</span>
              <ol className="text-xs text-gray-600 list-decimal pl-4 mt-2 space-y-1.5 font-medium">
                <li>Buka seksi menu <strong>Membership &raquo; Payments</strong> untuk melihat nominal tagihan aktif.</li>
                <li>Transfer nominal tagihan ke rekening yayasan resmi sesuai rincian invoice.</li>
                <li>Hubungi admin akademik untuk aktivasi manual instan atau konfirmasi loket pembayaran tunai.</li>
              </ol>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest border-b pb-3 mb-4">
                Support Kontak Fast Respon
              </h3>
              <p className="text-xs text-gray-500 mt-1 mb-4">Butuh bantuan darurat mengenai registrasi kelas anak Anda?</p>
              <div className="space-y-3 font-sans">
                <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                  <span className="text-[9px] uppercase font-bold text-indigo-500 block">NOC & helpdesk Email</span>
                  <a href="mailto:support@englishlearn.com" className="text-xs font-bold text-indigo-700 block mt-0.5">support@englishlearn.com</a>
                </div>
                <div className="p-3 bg-gray-50 border rounded-lg">
                  <span className="text-[9px] uppercase font-bold text-gray-500 block">Dukungan Wali Murid</span>
                  <span className="text-xs font-bold text-gray-800 block mt-0.5">Jam Operasional: Senin - Sabtu (08.00 - 17.00 WIB)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <PortalLayout>
      {/* Premium Welcome Header Block */}
      {userProfile && (
        <div className="mb-8 bg-white p-6 rounded-xl border border-gray-300 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            {userProfile.profile?.profile_photo_path && userProfile.profile?.photo_status === 'APPROVED' ? (
              <img 
                src={userProfile.profile.profile_photo_path} 
                alt={userProfile.user.full_name} 
                className="h-16 w-16 rounded-full object-cover border-2 border-indigo-200 shadow-sm" 
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xl border-2 border-indigo-100 uppercase">
                {userProfile.user.full_name.substring(0, 2)}
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold text-gray-950 tracking-tight">Selamat Datang, {userProfile.user.full_name}!</h2>
              <p className="text-xs text-gray-500 mt-1">
                Akses Peran: <span className="font-extrabold text-indigo-600 uppercase">{getRoleLabel(role)}</span>
                <span className="mx-2">•</span>
                Tanggal Audit: <span className="font-semibold text-gray-700">{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </p>
            </div>
          </div>

          <div className="text-left md:text-right w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">Status Kelengkapan Onboarding</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-md">
                Completion: {userProfile.user.profile_completion_percentage}%
              </span>
              {userProfile.user.profile_completion_percentage < 100 && (
                <Link 
                  to="/profile-wizard" 
                  className="text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1 rounded-md transition"
                >
                  Selesaikan Sekarang (Wizard)
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Title Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-950 tracking-tight flex items-center gap-2">
          <Sparkles className="text-indigo-600" size={28} /> System Portal Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">Pangkas asimetri informasi dengan kontrol audit otomatis lokal dari database klan SQLite.</p>
      </div>

      {/* Conditional Dashboard Router depending on System Role */}
      {role === 'ROLE_SUPER_ADMIN' && renderSuperAdminDashboard()}
      {role === 'ROLE_OWNER' && renderOwnerDashboard()}
      {role === 'ROLE_TEACHER' && renderTeacherDashboard()}
      {role === 'ROLE_STUDENT' && renderStudentDashboard()}
      {role === 'ROLE_PARENT' && renderParentDashboard()}
    </PortalLayout>
  );
}
