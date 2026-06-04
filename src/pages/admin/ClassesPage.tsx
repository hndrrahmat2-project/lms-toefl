import React, { useState, useEffect } from 'react';
import PortalLayout from '../../components/PortalLayout';
import { Search, Plus, Filter, Edit2, Trash2, Calendar, Users, Inbox, Award } from 'lucide-react';

export default function ClassesPage() {
  const [classes, setClasses] = useState<any[]>([]);
  const [programs, setPrograms] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [progFilter, setProgFilter] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [activeId, setActiveId] = useState<number | null>(null);

  // Form Fields
  const [classCode, setClassCode] = useState('');
  const [className, setClassName] = useState('');
  const [programId, setProgramId] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [capacity, setCapacity] = useState('20');
  const [status, setStatus] = useState('ACTIVE');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const resC = await fetch('/api/classes', { headers });
      const dataC = await resC.json();
      if (dataC.success) setClasses(dataC.data);

      const resP = await fetch('/api/programs', { headers });
      const dataP = await resP.json();
      setPrograms(dataP);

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
    setClassCode(`CLS-${Date.now().toString().slice(-4)}`);
    setClassName('');
    setProgramId(programs[0]?.id || '');
    setTeacherName('');
    setCapacity('20');
    setStatus('ACTIVE');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setModalMode('edit');
    setActiveId(item.id);
    setClassCode(item.class_code);
    setClassName(item.class_name);
    setProgramId(item.program_id.toString());
    setTeacherName(item.teacher_name);
    setCapacity(item.capacity.toString());
    setStatus(item.status);
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!classCode || !className || !programId || !teacherName || !capacity) {
      setErrorMsg('Semua kolom wajib diisi.');
      return;
    }

    const payload = {
      class_code: classCode,
      class_name: className,
      program_id: parseInt(programId),
      teacher_name: teacherName,
      capacity: parseInt(capacity),
      status
    };

    try {
      const url = modalMode === 'create' ? '/api/classes' : `/api/classes/${activeId}`;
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
        setErrorMsg(data.error || 'Gagal menyimpan kelas.');
      }
    } catch (e) {
      setErrorMsg('Terjadi kesalahan jaringan.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Yakin ingin menghapus kelas ini?')) return;
    try {
      const res = await fetch(`/api/classes/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      } else {
        alert(data.error || 'Gagal menghapus kelas.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = classes.filter(item => {
    const term = search.toLowerCase();
    const nameMatch = item.class_name?.toLowerCase().includes(term) || item.class_code?.toLowerCase().includes(term) || item.teacher_name?.toLowerCase().includes(term);
    const progMatch = progFilter ? item.program_id.toString() === progFilter : true;
    return nameMatch && progMatch;
  });

  return (
    <PortalLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-950 tracking-tight flex items-center gap-2">
            <Users className="text-indigo-600" size={26} /> Academic - Classes management
          </h1>
          <p className="text-xs text-gray-500 mt-1">Mengelola daftar kelas belajar mengajar, guru pengajar, kode ruang, dan kapasitas siswa.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-bold rounded-lg shadow-sm font-sans tracking-wide transition uppercase border border-indigo-700"
        >
          <Plus size={14} /> Buat Kelas Baru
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
            placeholder="Cari kelas, pengajar, kode ruang..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-gray-500 border border-gray-300 rounded-lg bg-gray-50 uppercase whitespace-nowrap">
            <Filter size={14} /> Program Studi
          </span>
          <select
            value={progFilter}
            onChange={(e) => setProgFilter(e.target.value)}
            className="border border-gray-300 rounded-lg py-2 px-3 text-xs font-bold text-gray-700 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          >
            <option value="">SEMUA PROGRAM</option>
            {programs.map(p => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs font-bold text-gray-500">Memuat data kelas...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white py-16 text-center border border-gray-300 rounded-xl shadow-sm text-gray-500">
          <Inbox size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-sm font-bold">Tidak ada kelas ditemukan.</p>
          <p className="text-xs text-gray-400 mt-1">Coba sesuaikan kata kunci atau filter program.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-extrabold uppercase tracking-wider">
                <th className="p-4">Kode Kelas</th>
                <th className="p-4">Nama Kelas</th>
                <th className="p-4">Program Studi</th>
                <th className="p-4">Pengajar / Mentor</th>
                <th className="p-4 text-center">Kapasitas Maks</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <span className="font-extrabold text-indigo-600 font-mono tracking-tight">{item.class_code}</span>
                  </td>
                  <td className="p-4">
                    <div className="font-extrabold text-gray-950 text-sm">{item.class_name}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-800">{item.program_name}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-700 flex items-center gap-1.5">
                      <Award size={12} className="text-amber-500" /> {item.teacher_name}
                    </div>
                  </td>
                  <td className="p-4 text-center font-mono font-bold text-gray-600 text-sm">
                    {item.capacity} Siswa
                  </td>
                  <td className="p-4 text-center">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                      item.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      'bg-gray-50 text-gray-700 border-gray-200'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md border border-blue-200"
                        title="Edit Kelas"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-md border border-red-200"
                        title="Hapus Kelas"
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
          <div className="bg-white p-6 rounded-xl border border-gray-300 shadow-xl max-w-sm w-full">
            <h2 className="text-base font-black text-gray-950 uppercase tracking-tight mb-4">
              {modalMode === 'create' ? 'Buat Kelas Baru' : 'Edit Informasi Kelas'}
            </h2>

            {errorMsg && (
              <div className="bg-red-50 text-red-700 text-xs font-bold border border-red-200 p-2.5 rounded-lg mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Kode Kelas</label>
                  <input
                    type="text"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value)}
                    className="w-full text-xs font-mono font-bold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100 uppercase"
                    placeholder="CLS-KIDS"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Nama Kelas</label>
                  <input
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    placeholder="Kids A, TOEFL Weekend"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Pilih Program Akademik</label>
                <select
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                >
                  {programs.map(p => (
                    <option key={p.id} value={p.id}>{p.title} ({p.program_code})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Nama Pengajar / Mentor</label>
                <input
                  type="text"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                  placeholder="Guru Demo, Mr. Stephen"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Kapasitas Maks</label>
                  <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                    placeholder="20"
                    min="1"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Status Keaktifan</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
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
