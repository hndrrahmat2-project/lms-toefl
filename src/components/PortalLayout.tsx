import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutGrid, Users, BookOpen, FileText, ChevronDown, ChevronRight, Settings, CreditCard, Shield } from 'lucide-react';

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState<any>(null);
  const [branding, setBranding] = useState({
    name: 'English Learning Ecosystem Platform',
    tagline: 'Mastering English, Empowering Futures'
  });

  const isDev = (import.meta as any).env?.DEV || 
                window.location.hostname.includes('localhost') || 
                window.location.hostname.includes('ais-dev');

  useEffect(() => {
    // 1. Fetch user profile identity & enforce authentication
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
    .then(data => {
      setUserProfile(data);
    })
    .catch(err => {
      console.error("Error loading layout identity info:", err);
      // If profile fetch fails (e.g. invalid/expired token), clear it and redirect
      localStorage.removeItem('token');
      navigate('/login');
    });

    // 2. Fetch platform branding dynamically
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
      .catch(err => console.error("Error loading branding settings in layout:", err));
  }, []);

  const getInitials = (fullName: string) => {
    if (!fullName) return '?';
    const parts = fullName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return fullName.substring(0, 2).toUpperCase();
  };

  const menu = [
    { name: 'Dashboard', path: '/app/dashboard', icon: LayoutGrid },
    {
      name: 'Users', icon: Users, children: [
        { name: 'User List', path: '/app/users' },
        { name: 'User Profiles', path: '/app/users?view=profiles' },
        { name: 'Roles', path: '/app/users?view=roles' },
      ]
    },
    {
      name: 'Academic', icon: BookOpen, children: [
        { name: 'Programs', path: '/app/programs' },
        { name: 'Enrollment', path: '/app/enrollment' },
        { name: 'Classes', path: '/app/classes' },
        { name: 'Certificates', path: '/app/certificates', isUnderDevelopment: true },
      ]
    },
    {
      name: 'Membership', icon: CreditCard, children: [
        { name: 'Packages', path: '/app/packages' },
        { name: 'Subscriptions', path: '/app/subscriptions' },
        { name: 'Payments', path: '/app/payments' },
      ]
    },
    {
      name: 'Content', icon: FileText, children: [
        { name: 'Articles', path: '/app/content?tab=articles' },
        { name: 'Gallery', path: '/app/content?tab=gallery' },
        { name: 'Testimonials', path: '/app/content?tab=testimonials' },
        { name: 'FAQ', path: '/app/content?tab=faq' },
      ]
    },
    { 
      name: 'System', 
      icon: Settings, 
      children: [
        { name: 'Settings', path: '/app/settings' },
        { name: 'Help & Documentation', path: '/app/docs' }
      ] 
    }
  ];

  // We find which parent contains the active route, if any, and initialize openParents with it.
  const [openParents, setOpenParents] = useState<string[]>(() => {
    const parentWithActiveChild = menu.find(item => 
      item.children?.some(child => {
        const basePath = child.path.split('?')[0];
        return basePath === location.pathname;
      })
    );
    return parentWithActiveChild ? [parentWithActiveChild.name] : [];
  });

  const toggleParent = (name: string) => {
    setOpenParents(prev => prev.includes(name) ? prev.filter(p => p !== name) : [...prev, name]);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      
      {/* 100% Clean Side Drawer Bar with dynamic properties */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between shrink-0 shadow-sm">
        <div className="flex-1 overflow-y-auto">
          {/* Organization identity header block */}
          <div className="p-5 border-b border-gray-100 bg-slate-50/50 flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <BookOpen size={18} />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-black text-gray-950 tracking-tight truncate leading-tight">
                {branding.name}
              </h1>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider truncate mt-0.5">
                {branding.tagline}
              </p>
            </div>
          </div>

          {/* User Identity Section */}
          <div className="p-4 border-b border-gray-100 bg-white">
            <div className="flex items-center gap-3">
              {userProfile?.profile?.profile_photo_path && userProfile?.profile?.photo_status === 'APPROVED' ? (
                <img 
                  src={userProfile.profile.profile_photo_path} 
                  alt={userProfile.user.full_name} 
                  className="h-11 w-11 rounded-full object-cover border border-indigo-200 shadow-sm" 
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="h-11 w-11 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm border border-indigo-200 uppercase shrink-0">
                  {getInitials(userProfile?.user?.full_name || 'User')}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <h2 className="text-xs font-extrabold text-gray-900 truncate tracking-tight">
                  {userProfile?.user?.full_name || 'Loading...'}
                </h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-black tracking-widest uppercase bg-indigo-50 text-indigo-700 border border-indigo-100 mt-1">
                  {userProfile?.user?.role ? userProfile.user.role.replace('ROLE_', '').replace('_', ' ') : ''}
                </span>
              </div>
            </div>
            
            {/* Completion Widget */}
            {userProfile?.user && (
              <div className="mt-3.5 bg-slate-50 p-2.5 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                  <span>Profil Auditing</span>
                  <span className="font-mono text-indigo-600">{userProfile.user.profile_completion_percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full transition-all duration-500 rounded-full" 
                    style={{ width: `${userProfile.user.profile_completion_percentage}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-2 text-[10px] uppercase tracking-widest font-extrabold text-gray-400 mt-3">Sistem Navigasi</div>
          
          <nav className="mt-1 text-xs space-y-0.5 px-2">
            {menu.map((item) => {
              const userRole = userProfile?.user?.role || '';
              const isAuthorizedSideRole = ['ROLE_SUPER_ADMIN', 'ROLE_OWNER', 'ROLE_TEACHER'].includes(userRole);
              
              // Filter children based on roles (hide Programs academic catalog item for students and parents)
              const filteredChildren = item.children?.filter(child => {
                if (child.name === 'Programs' && !isAuthorizedSideRole) {
                  return false;
                }
                return true;
              }) || [];

              if (item.children && filteredChildren.length === 0) {
                return null;
              }

              return (
                <div key={item.name}>
                  {item.children ? (
                    <>
                      <button 
                        onClick={() => toggleParent(item.name)} 
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-slate-100 transition cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <item.icon size={16} className="text-gray-400" />
                          <span className="font-semibold text-gray-700">{item.name}</span>
                        </div>
                        {openParents.includes(item.name) ? <ChevronDown size={14} className="text-gray-400" /> : <ChevronRight size={14} className="text-gray-400" />}
                      </button>
                      
                      {openParents.includes(item.name) && (
                        <div className="mt-1 ml-4 border-l border-gray-200 pl-2 space-y-1">
                          {filteredChildren.map(child => {
                            const isQueryActive = child.path.includes('?') 
                              ? (location.pathname + location.search) === child.path
                              : location.pathname === child.path;
                            return (
                              <NavLink 
                                key={child.name} 
                                to={child.isUnderDevelopment ? '#' : child.path} 
                                onClick={child.isUnderDevelopment ? (e) => e.preventDefault() : undefined}
                                className={`block px-3 py-2 rounded-md text-xs font-semibold text-gray-500 hover:text-indigo-600 hover:bg-slate-50 transition ${
                                  isQueryActive && !child.isUnderDevelopment 
                                    ? 'text-indigo-600 font-extrabold bg-indigo-50/55' 
                                    : ''
                                } ${child.isUnderDevelopment ? 'opacity-50 cursor-not-allowed' : ''}`}
                              >
                                <div className="flex items-center justify-between gap-2 w-full">
                                  <span>{child.name}</span>
                                  {child.isUnderDevelopment && (
                                    <span className="text-[8px] text-amber-600 bg-amber-50 border border-amber-200 px-1 py-0.5 rounded font-bold tracking-wider whitespace-nowrap uppercase scale-90 origin-right">
                                      Dev
                                    </span>
                                  )}
                                </div>
                              </NavLink>
                            );
                          })}
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink 
                      to={item.path} 
                      end 
                      className={({ isActive }) => `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-slate-100 transition font-semibold ${
                        isActive 
                          ? 'bg-indigo-50 text-indigo-700 font-extrabold shadow-sm' 
                          : 'text-gray-700'
                      }`}
                    >
                      {({ isActive }) => (
                        <>
                          <item.icon size={16} className={isActive ? "text-indigo-600" : "text-gray-400"} />
                          <span>{item.name}</span>
                        </>
                      )}
                    </NavLink>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Sidebar developer token footprint */}
        {isDev && (
          <div className="p-3 bg-indigo-950 text-white text-[9px] font-semibold text-center border-t border-indigo-900 tracking-wide">
            DEV MODE ACTIVE • SQLITE ENGINE
          </div>
        )}
      </aside>

      {/* Main portal framework layout */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sm:px-8 shadow-sm shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-indigo-700 bg-indigo-50/70 border border-indigo-100 rounded px-2 py-1 tracking-wider uppercase">
              {branding.name} Portal v1.0
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5 border-r border-gray-200 pr-4">
              {userProfile?.profile?.profile_photo_path && userProfile?.profile?.photo_status === 'APPROVED' ? (
                <img 
                  src={userProfile.profile.profile_photo_path} 
                  alt={userProfile.user.full_name} 
                  className="h-8 w-8 rounded-full object-cover border border-indigo-200" 
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xs border border-indigo-200 uppercase shrink-0">
                  {getInitials(userProfile?.user?.full_name || 'User')}
                </div>
              )}
              <div className="text-left hidden sm:block">
                <span className="text-xs font-extrabold text-gray-800 block truncate max-w-[120px]">
                  {userProfile?.user?.full_name || 'Loading...'}
                </span>
                <span className="text-[9px] font-black text-indigo-600 tracking-wider uppercase block">
                  {userProfile?.user?.role ? userProfile.user.role.replace('ROLE_', '').replace('_', ' ') : ''}
                </span>
              </div>
            </div>

            <button 
              onClick={handleLogout} 
              className="text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-rose-100/70 px-3 py-1.5 rounded-xl border border-red-200 transition cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Client screen content context */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
