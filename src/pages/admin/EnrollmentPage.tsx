import React, { useState, useEffect } from 'react';
import PortalLayout from '../../components/PortalLayout';
import { Search, Plus, Filter, Edit2, Trash2, CheckCircle, FileText, Calendar, Inbox, Notebook } from 'lucide-react';

export default function EnrollmentPage() {
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [activeId, setActiveId] = useState<number | null>(null);
  
  // Form fields
  const [userId, setUserId] = useState('');
  const [packageId, setPackageId] = useState('');
  const [enrollmentCode, setEnrollmentCode] = useState('');
  const [status, setStatus] = useState('PENDING');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Fetch data
  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const resE = await fetch('/api/enrollments', { headers });
      const dataE = await resE.json();
      if (dataE.success) setEnrollments(dataE.data);
      
      const resU = await fetch('/api/users', { headers });
      const dataU = await resU.json();
      // Only students for enrollment list
      setUsers(dataU.filter?.((u: any) => u.role === 'ROLE_STUDENT') || dataU);
      
      const resP = await fetch('/api/packages', { headers });
      const dataP = await resP.json();
      if (dataP.success) setPackages(dataP.data);
      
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
    setUserId(users[0]?.id || '');
    setPackageId(packages[0]?.id || '');
    setEnrollmentCode(`ENR-${Date.now().toString().slice(-6)}`);
    setStatus('PENDING');
    setNotes('');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setModalMode('edit');
    setActiveId(item.id);
    setUserId(item.user_id.toString());
    setPackageId(item.package_id.toString());
    setEnrollmentCode(item.enrollment_code);
    setStatus(item.status);
    setNotes(item.notes || '');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !packageId) {
      setErrorMsg('Siswa dan Paket wajib dipilih.');
      return;
    }
    
    const payload = {
      user_id: parseInt(userId),
      package_id: parseInt(packageId),
      enrollment_code: enrollmentCode,
      status,
      notes
    };

    try {
      const url = modalMode === 'create' ? '/api/enrollments' : `/api/enrollments/${activeId}`;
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
        setErrorMsg(data.error || 'Terjadi kesalahan saat menyimpan data.');
      }
    } catch (err) {
      setErrorMsg('Terjadi kesalahan jaringan.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus catatan pendaftaran ini?')) return;
    try {
      const res = await fetch(`/api/enrollments/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      } else {
        alert(data.error || 'Gagal menghapus enrollment.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleQuickApprove = async (item: any) => {
    try {
      const res = await fetch(`/api/enrollments/${item.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          ...item,
          status: 'ACTIVE'
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      } else {
        alert(data.error || 'Gagal mengubah status.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = enrollments.filter(item => {
    const term = search.toLowerCase();
    const nameMatch = item.student_name?.toLowerCase().includes(term) || item.student_email?.toLowerCase().includes(term) || item.enrollment_code?.toLowerCase().includes(term);
    const statusMatch = statusFilter ? item.status === statusFilter : true;
    return nameMatch && statusMatch;
  });

  return (
    <PortalLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-950 tracking-tight flex items-center gap-2">
            <Notebook className="text-indigo-600" size={26} /> Academic - Enrollment Management
          </h1>
          <p className="text-xs text-gray-500 mt-1">Mengelola alur pendaftaran siswa ke paket kursus atau program belajar.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-bold rounded-lg shadow-sm font-sans tracking-wide transition uppercase focus:ring-2 focus:ring-indigo-200"
        >
          <Plus size={14} /> Daftarkan Siswa Baru
        </button>
      </div>

      {/* Control Actions */}
      <div className="bg-white p-4 rounded-xl border border-gray-300 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode pendaftaran, nama siswa atau email..."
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
            <option value="PENDING">PENDING</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs font-bold text-gray-500">Memuat data pendaftaran...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white py-16 text-center border border-gray-300 rounded-xl shadow-sm text-gray-500">
          <Inbox size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-sm font-bold">Tidak ada data pendaftaran ditemukan.</p>
          <p className="text-xs text-gray-400 mt-1">Coba sesuaikan kata kunci pencarian atau filter tab.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-extrabold uppercase tracking-wider">
                <th className="p-4">Kode / Tanggal</th>
                <th className="p-4">Siswa</th>
                <th className="p-4">Paket Kursus</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4">Catatan</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-extrabold text-blue-600 font-mono tracking-tight">{item.enrollment_code}</div>
                    <div className="text-gray-400 text-[10px] mt-0.5 flex items-center gap-1 font-semibold">
                      <Calendar size={10} /> {new Date(item.enrollment_date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-extrabold text-gray-950">{item.student_name}</div>
                    <div className="text-gray-400 text-[11px] mt-0.5">{item.student_email}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-800">{item.package_name}</div>
                    <div className="text-indigo-600 text-[10px] uppercase font-bold tracking-wider mt-0.5">{item.package_code}</div>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                      item.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      item.status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      item.status === 'COMPLETED' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      'bg-gray-50 text-gray-700 border-gray-200'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500 font-medium max-w-xs truncate" title={item.notes}>
                    {item.notes || '-'}
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-1.5 font-sans">
                      {item.status === 'PENDING' && (
                        <button
                          onClick={() => handleQuickApprove(item)}
                          className="p-1 px-2 rounded-md bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-300 font-semibold text-emerald-700 text-[10px] uppercase flex items-center gap-1 tracking-wider"
                          title="Selesaikan pendaftaran dan aktifkan otomatis"
                        >
                          <CheckCircle size={11} /> Aktifkan
                        </button>
                      )}
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md border border-blue-200"
                        title="Edit pendaftaran"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-md border border-red-200"
                        title="Hapus pendaftaran"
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-xl max-w-md w-full animate-scale-up">
            <h2 className="text-base font-black text-gray-950 uppercase tracking-tight mb-4 flex items-center gap-1.5">
              <FileText className="text-indigo-600" size={18} />
              {modalMode === 'create' ? 'Daftarkan Siswa Baru' : 'Edit Pendaftaran Siswa'}
            </h2>
            
            {errorMsg && (
              <div className="bg-red-50 text-red-700 text-xs font-bold border border-red-200 p-2.5 rounded-lg mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1.5">Pilih Siswa (Student)</label>
                <select
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
                  disabled={modalMode === 'edit'}
                >
                  {users.length === 0 ? (
                    <option value="">Belum ada siswa terdaftar</option>
                  ) : (
                    users.map(u => (
                      <option key={u.id} value={u.id}>{u.full_name} ({u.email})</option>
                    ))
                  )}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1.5">Pilih Paket Kursus (Packages)</label>
                <select
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
                >
                  {packages.length === 0 ? (
                    <option value="">Belum ada paket tersedia</option>
                  ) : (
                    packages.map(p => (
                      <option key={p.id} value={p.id}>{p.package_name} - Rp {p.price.toLocaleString()}</option>
                    ))
                  )}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1.5">Kode Pendaftaran</label>
                  <input
                    type="text"
                    value={enrollmentCode}
                    onChange={(e) => setEnrollmentCode(e.target.value)}
                    className="w-full text-xs font-mono font-bold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-100 focus:outline-none uppercase"
                    placeholder="ENR-XXXXXX"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1.5">Status Pendaftaran</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1.5">Catatan Tambahan (Notes)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-20 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
                  placeholder="Catatan pendaftaran, no hp wali, metode mendaftar..."
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold font-sans tracking-wide text-gray-500 hover:text-gray-700 uppercase"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold font-sans tracking-wide text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm uppercase focus:ring-2 focus:ring-indigo-100 border border-indigo-700"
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
