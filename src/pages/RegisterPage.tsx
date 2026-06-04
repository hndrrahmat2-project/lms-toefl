import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, User, Mail, Phone, Lock, Sparkles, AlertCircle, CheckCircle2, ArrowRight, Home } from 'lucide-react';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [branding, setBranding] = useState({
    name: 'English Learning Ecosystem Platform',
    tagline: 'Mastering English, Empowering Futures'
  });
  const navigate = useNavigate();

  useEffect(() => {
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
      .catch(err => console.error("Error loading branding in register:", err));
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: fullName, email, whatsapp, password })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setSuccessMsg("Pendaftaran berhasil! Akun Anda telah terdaftar. Silakan login.");
        setFullName('');
        setEmail('');
        setWhatsapp('');
        setPassword('');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setErrorMsg(data.message || "Pendaftaran gagal. Pastikan email & nomor WhatsApp belum terdaftar.");
      }
    } catch (err) {
      setErrorMsg("Koneksi gagal. Silakan coba kembali.");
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

          {/* Registration Card */}
          <div className="bg-white rounded-2xl border border-gray-300 shadow-sm overflow-hidden">
            {/* Header tab decoration */}
            <div className="bg-slate-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <span className="text-xs font-black text-gray-700 uppercase tracking-wider">
                Buat Akun Baru
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                <Sparkles size={10} /> Auto-Enroll Ready
              </span>
            </div>

            <div className="p-6 sm:p-8">
              {/* Dynamic Notification blocks */}
              {errorMsg && (
                <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-start gap-2.5 animate-fade-in">
                  <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Opps! Terjadi kesalahan</span>
                    <p className="mt-0.5 text-rose-700 leading-relaxed">{errorMsg}</p>
                  </div>
                </div>
              )}

              {successMsg && (
                <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-start gap-2.5 animate-fade-in">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Pendaftaran Berhasil!</span>
                    <p className="mt-0.5 text-emerald-700 leading-relaxed">{successMsg}</p>
                  </div>
                </div>
              )}

              <form className="space-y-4" onSubmit={handleRegister}>
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-gray-400 tracking-wider">
                    Nama Lengkap
                  </label>
                  <div className="relative mt-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <User size={16} />
                    </div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="Contoh: Kinanti Aulia"
                      className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all font-medium text-gray-950 placeholder-gray-400"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-gray-400 tracking-wider">
                    Alamat Email
                  </label>
                  <div className="relative mt-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Mail size={16} />
                    </div>
                    <input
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
                  <label className="block text-[11px] font-extrabold uppercase text-gray-400 tracking-wider">
                    Nomor WhatsApp / HP
                  </label>
                  <div className="relative mt-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Phone size={16} />
                    </div>
                    <input
                      type="text"
                      value={whatsapp}
                      onChange={e => setWhatsapp(e.target.value)}
                      placeholder="Contoh: 0812XXXXXXXX"
                      className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all font-medium text-gray-950 placeholder-gray-400"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-gray-400 tracking-wider">
                    Kata Sandi Akun
                  </label>
                  <div className="relative mt-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Lock size={16} />
                    </div>
                    <input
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

                {/* Terms Notice and Privacy Guidance */}
                <p className="text-[10px] text-gray-400 leading-normal font-medium py-1">
                  Dengan mendaftar, Anda menyetujui <span className="text-indigo-600 font-bold hover:underline cursor-pointer">Ketentuan Layanan</span> dan <span className="text-indigo-600 font-bold hover:underline cursor-pointer">Kebijakan Privasi</span> platform pendidikan kami.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase border border-indigo-700 shadow-sm transition hover:shadow flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? 'Mendaftarkan Akun...' : 'Daftar Sekarang'}
                  {!loading && <ArrowRight size={14} />}
                </button>
              </form>

              <div className="mt-6 flex flex-col items-center gap-2 text-xs text-gray-500 border-t pt-4">
                <div>
                  Sudah memiliki akun terdaftar?{' '}
                  <Link to="/login" className="text-indigo-600 hover:text-indigo-800 font-extrabold transition underline underline-offset-2">
                    Kembali ke Login
                  </Link>
                </div>
                <div className="mt-1">
                  <Link 
                    to="/app/dashboard" 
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
