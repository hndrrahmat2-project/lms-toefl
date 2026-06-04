import React, { useState, useEffect } from 'react';
import PortalLayout from '../../components/PortalLayout';
import { Search, Plus, Filter, Edit2, Trash2, Calendar, CheckSquare, Inbox, ShieldCheck } from 'lucide-react';

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [activeId, setActiveId] = useState<number | null>(null);

  // Form Fields
  const [enrollmentId, setEnrollmentId] = useState('');
  const [status, setStatus] = useState('ACTIVE');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [autoRenew, setAutoRenew] = useState('1');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const resS = await fetch('/api/subscriptions', { headers });
      const dataS = await resS.json();
      if (dataS.success) setSubscriptions(dataS.data);

      const resE = await fetch('/api/enrollments', { headers });
      const dataE = await resE.json();
      if (dataE.success) {
        // Only active/completed enrollments can trigger active subscription
        setEnrollments(dataE.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openCreateModal = () => {
    setModalMode('create');
    setEnrollmentId(enrollments[0]?.id?.toString() || '');
    setStatus('ACTIVE');
    const today = new Date().toISOString().split('T')[0];
    const threeMonthsLater = new Date();
    threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);
    const end = threeMonthsLater.toISOString().split('T')[0];
    
    setStartDate(today);
    setEndDate(end);
    setAutoRenew('1');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setModalMode('edit');
    setActiveId(item.id);
    setEnrollmentId(item.enrollment_id.toString());
    setStatus(item.status);
    setStartDate(item.start_date.split('T')[0]);
    setEndDate(item.end_date.split('T')[0]);
    setAutoRenew(item.auto_renew?.toString() || '1');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollmentId || !startDate || !endDate) {
      setErrorMsg('Pendaftaran, tanggal aktif dan kadaluarsa wajib diisi.');
      return;
    }

    const payload = {
      enrollment_id: parseInt(enrollmentId),
      status,
      start_date: startDate,
      end_date: endDate,
      auto_renew: parseInt(autoRenew)
    };

    try {
      const url = modalMode === 'create' ? '/api/subscriptions' : `/api/subscriptions/${activeId}`;
      const method = modalMode === 'create' ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        fetchData();
      } else {
        setErrorMsg(data.error || 'Gagal menyimpan status keanggotaan.');
      }
    } catch (e) {
      setErrorMsg('Terjadi kesalahan jaringan.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Yakin ingin menghapus keanggotaan ini?')) return;
    try {
      const res = await fetch(`/api/subscriptions/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      } else {
        alert(data.error || 'Gagal menghapus keanggotaan.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = subscriptions.filter(item => {
    const term = search.toLowerCase();
    const nameMatch = item.student_name?.toLowerCase().includes(term) || item.package_name?.toLowerCase().includes(term) || item.enrollment_code?.toLowerCase().includes(term);
    const statusMatch = statusFilter ? item.status === statusFilter : true;
    return nameMatch && statusMatch;
  });

  return (
    <PortalLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-950 tracking-tight flex items-center gap-2">
            <CheckSquare className="text-indigo-600" size={26} /> Membership - Subscriptions
          </h1>
          <p className="text-xs text-gray-500 mt-1">Mengontrol masa aktif lisensi belajar siswa, tanggal jatuh tempo billing, serta status perpanjangan otomatis.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-bold rounded-lg shadow-sm font-sans tracking-wide transition uppercase border border-indigo-700"
        >
          <Plus size={14} /> Tambah Keanggotaan Manual
        </button>
      </div>

      {/* Constraints controls */}
      <div className="bg-white p-4 rounded-xl border border-gray-300 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama siswa, kode pendaftaran..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-gray-500 border border-gray-300 rounded-lg bg-gray-50 uppercase whitespace-nowrap">
            <Filter size={14} /> Filter Status
          </span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg py-2 px-3 text-xs font-bold text-gray-700 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          >
            <option value="">SEMUA STATUS</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="PENDING">PENDING</option>
            <option value="EXPIRED">EXPIRED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs font-bold text-gray-500">Memuat data keanggotaan...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white py-16 text-center border border-gray-300 rounded-xl shadow-sm text-gray-500">
          <Inbox size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-sm font-bold">Tidak ada data keanggotaan ditemukan.</p>
          <p className="text-xs text-gray-400 mt-1">Status keanggotaan otomatis terbit ketika Pembayaran lunas.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden animate-fade-in">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-extrabold uppercase tracking-wider">
                <th className="p-4">Kode Pendaftaran</th>
                <th className="p-4">Siswa</th>
                <th className="p-4">Paket Langganan</th>
                <th className="p-4">Tanggal Mulai</th>
                <th className="p-4">Batas Expired</th>
                <th className="p-4 text-center">Auto-Renew</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <span className="font-extrabold text-indigo-600 font-mono tracking-tight">{item.enrollment_code}</span>
                  </td>
                  <td className="p-4">
                    <div className="font-extrabold text-gray-950">{item.student_name}</div>
                    <div className="text-gray-400 text-[10px]">{item.student_email}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-800">{item.package_name}</div>
                    <span className="text-[10px] text-gray-400 uppercase font-mono">{item.package_code}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-semibold text-gray-700">{new Date(item.start_date).toLocaleDateString()}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-bold text-red-600 flex items-center gap-1">
                      <Calendar size={11} /> {new Date(item.end_date).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-extrabold text-[10px] border tracking-wider uppercase scale-90 ${
                      item.auto_renew === 1 ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-gray-150 border-gray-300 text-gray-500'
                    }`}>
                      {item.auto_renew === 1 ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="p-4 text-center animate-pulse">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                      item.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      item.status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      item.status === 'EXPIRED' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                      'bg-gray-100 text-gray-700 border-gray-300'
                    }`}>
                      <ShieldCheck size={11} className={item.status === 'ACTIVE' ? 'text-emerald-700' : 'text-gray-400'} /> {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-center font-semibold">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md border border-blue-200"
                        title="Edit Keanggotaan"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-md border border-red-200"
                        title="Hapus Keanggotaan"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal CRUD */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-xl max-w-sm w-full animate-scale-up">
            <h2 className="text-base font-black text-gray-950 uppercase tracking-tight mb-4">
              {modalMode === 'create' ? 'Tambah Keanggotaan' : 'Edit Keanggotaan'}
            </h2>

            {errorMsg && (
              <div className="bg-red-50 text-red-700 text-xs font-bold border border-red-200 p-2.5 rounded-lg mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Pilih Record Pendaftaran Siswa</label>
                <select
                  value={enrollmentId}
                  onChange={(e) => setEnrollmentId(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  disabled={modalMode === 'edit'}
                >
                  {enrollments.length === 0 ? (
                    <option value="">Belum ada pendaftaran siswa</option>
                  ) : (
                    enrollments.map(e => (
                      <option key={e.id} value={e.id}>{e.student_name} - {e.package_name} ({e.enrollment_code})</option>
                    ))
                  )}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Tanggal Expired</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Status Keanggotaan</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="PENDING">PENDING</option>
                    <option value="EXPIRED">EXPIRED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Auto-Renew</label>
                  <select
                    value={autoRenew}
                    onChange={(e) => setAutoRenew(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                  >
                    <option value="1">Aktif (Yes)</option>
                    <option value="0">Nonaktif (No)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-700 uppercase"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm uppercase border border-indigo-700 font-sans"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
