import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, Sparkles, AlertCircle, ArrowRight, Home } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [branding, setBranding] = useState({
    name: 'English Learning Ecosystem Platform',
    tagline: 'Mastering English, Empowering Futures'
  });
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Fetch live system settings for dynamic branding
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
      .catch(err => console.error("Error loading branding settings:", err));

    // 2. Load stored remember me email
    const savedEmail = localStorage.getItem('remembered_email');
    const savedRemember = localStorage.getItem('remember_me') === 'true';
    if (savedRemember && savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.status === 'success') {
        localStorage.setItem('token', data.data.token);

        // Save or clear remember-me preference
        if (rememberMe) {
          localStorage.setItem('remembered_email', email);
          localStorage.setItem('remember_me', 'true');
        } else {
          localStorage.removeItem('remembered_email');
          localStorage.setItem('remember_me', 'false');
        }

        // Standard operational roles router as requested
        if (data.data.role === 'ROLE_SUPER_ADMIN') {
          navigate('/app/dashboard');
        } else if (data.data.profile_completion_percentage < 100) {
          navigate('/profile-wizard');
        } else {
          navigate('/dashboard');
        }
      } else {
        setErrorMsg(data.message || "Email atau password yang Anda masukkan salah.");
      }
    } catch (err) {
      setErrorMsg("Koneksi gagal. Silakan coba beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 font-sans">
      {/* Top Golden Accent Banner Line */}
      <div className="h-1.5 w-full bg-amber-500 shrink-0"></div>

      <div className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-sm sm:max-w-md">
          {/* Platform Identity */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600 text-white shadow-sm border border-indigo-700 mb-3 hover:scale-105 transition-transform duration-200">
              <BookOpen size={24} />
            </div>
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              {branding.name}
            </h2>
            <p className="text-xs text-gray-500 font-medium tracking-wide mt-1 uppercase">
              {branding.tagline}
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
            {/* Header tab decoration */}
            <div className="bg-slate-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <span className="text-xs font-black text-gray-700 uppercase tracking-wider">
                Masuk ke Akun Anda
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                <Sparkles size={10} /> Secure Portal
              </span>
            </div>

            <div className="p-6 sm:p-8">
              {/* Dynamic Notification Block */}
              {errorMsg && (
                <div id="login-error-toast" className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-start gap-2.5 animate-fade-in">
                  <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Gagal masuk portal</span>
                    <p className="mt-0.5 text-rose-700 leading-relaxed">{errorMsg}</p>
                  </div>
                </div>
              )}

              <form className="space-y-4" onSubmit={handleLogin}>
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-gray-400 tracking-wider">
                    Alamat Email
                  </label>
                  <div className="relative mt-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Mail size={16} />
                    </div>
                    <input
                      id="login-email-input"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="nama@domain.com"
                      className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all font-medium text-gray-950 placeholder-gray-400"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center">
                    <label className="block text-[11px] font-extrabold uppercase text-gray-400 tracking-wider">
                      Kata Sandi
                    </label>
                  </div>
                  <div className="relative mt-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Lock size={16} />
                    </div>
                    <input
                      id="login-password-input"
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all font-medium text-gray-950 placeholder-gray-400"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Remember Me & Forgot Password bar */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 text-gray-600 font-bold cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={e => setRememberMe(e.target.checked)}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                    />
                    <span>Ingat Saya</span>
                  </label>
                  <Link 
                    to="/forgot-password" 
                    className="text-indigo-600 hover:text-indigo-800 font-extrabold transition hover:underline"
                  >
                    Lupa Password?
                  </Link>
                </div>

                <button
                  id="login-submit-button"
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase border border-indigo-700 shadow-sm transition hover:shadow flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? 'Silakan Tunggu...' : 'Masuk Portal'}
                  {!loading && <ArrowRight size={14} />}
                </button>
              </form>

              <div className="mt-6 flex flex-col items-center gap-2 text-xs text-gray-500 border-t pt-4">
                <div>
                  Belum memiliki akun terdaftar?{' '}
                  <Link to="/register" className="text-indigo-600 hover:text-indigo-800 font-extrabold transition underline underline-offset-2">
                    Daftar Sekarang
                  </Link>
                </div>
                <div className="mt-1">
                  <Link 
                    to="/" 
                    className="inline-flex items-center gap-1 text-[11px] font-extrabold text-gray-500 hover:text-gray-800 transition"
                  >
                    <Home size={12} /> Kembali ke Beranda
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer information block */}
      <div className="py-4 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest shrink-0 border-t bg-white">
        © {new Date().getFullYear()} {branding.name}. Powered by Open Source Technology.
      </div>
    </div>
  );
}
