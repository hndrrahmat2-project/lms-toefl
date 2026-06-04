import React, { useState, useEffect } from 'react';
import PortalLayout from '../../components/PortalLayout';
import { Search, Plus, Filter, Edit2, Trash2, Calendar, DollarSign, Inbox, Layers } from 'lucide-react';

export default function PackagesPage() {
  const [packages, setPackages] = useState<any[]>([]);
  const [programs, setPrograms] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [progFilter, setProgFilter] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [activeId, setActiveId] = useState<number | null>(null);

  // Form Fields
  const [programId, setProgramId] = useState('');
  const [packageCode, setPackageCode] = useState('');
  const [packageName, setPackageName] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('3');
  const [durationUnit, setDurationUnit] = useState('Months');
  const [price, setPrice] = useState('1500000');
  const [maxStudents, setMaxStudents] = useState('15');
  const [status, setStatus] = useState('ACTIVE');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const resK = await fetch('/api/packages', { headers });
      const dataK = await resK.json();
      if (dataK.success) setPackages(dataK.data);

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
    setProgramId(programs[0]?.id || '');
    setPackageCode(`PKG-${Date.now().toString().slice(-4)}`);
    setPackageName('');
    setDescription('');
    setDuration('3');
    setDurationUnit('Months');
    setPrice('1500000');
    setMaxStudents('15');
    setStatus('ACTIVE');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setModalMode('edit');
    setActiveId(item.id);
    setProgramId(item.program_id?.toString() || '');
    setPackageCode(item.package_code);
    setPackageName(item.package_name);
    setDescription(item.description || '');
    setDuration(item.duration.toString());
    setDurationUnit(item.duration_unit);
    setPrice(item.price.toString());
    setMaxStudents(item.max_students ? item.max_students.toString() : '');
    setStatus(item.status);
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!packageName || !packageCode || !duration || !durationUnit || price === undefined) {
      setErrorMsg('Kode, nama, durasi dan harga wajib diisi.');
      return;
    }

    const payload = {
      program_id: programId ? parseInt(programId) : null,
      package_code: packageCode,
      package_name: packageName,
      description,
      duration: parseInt(duration),
      duration_unit: durationUnit,
      price: parseFloat(price),
      max_students: maxStudents ? parseInt(maxStudents) : null,
      status
    };

    try {
      const url = modalMode === 'create' ? '/api/packages' : `/api/packages/${activeId}`;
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
        setErrorMsg(data.error || 'Gagal menyimpan paket harga.');
      }
    } catch (e) {
      setErrorMsg('Terjadi kesalahan jaringan.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Yakin ingin menghapus paket komersial ini?')) return;
    try {
      const res = await fetch(`/api/packages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      } else {
        alert(data.error || 'Gagal menghapus paket.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = packages.filter(item => {
    const term = search.toLowerCase();
    const nameMatch = item.package_name?.toLowerCase().includes(term) || item.package_code?.toLowerCase().includes(term);
    const progMatch = progFilter ? item.program_id?.toString() === progFilter : true;
    return nameMatch && progMatch;
  });

  return (
    <PortalLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-950 tracking-tight flex items-center gap-2">
            <Layers className="text-indigo-600" size={26} /> Membership - Packages Config
          </h1>
          <p className="text-xs text-gray-500 mt-1">Mengelola paket harga langganan (Commercial Offerings), durasi billing, serta pagu murid.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-bold rounded-lg shadow-sm font-sans tracking-wide transition uppercase border border-indigo-700"
        >
          <Plus size={14} /> Buat Paket Baru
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
            placeholder="Cari nama paket, kode promo..."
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
        <div className="py-20 text-center text-xs font-bold text-gray-500">Memuat data paket komersial...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white py-16 text-center border border-gray-300 rounded-xl shadow-sm text-gray-500">
          <Inbox size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-sm font-bold">Tidak ada paket ditemukan.</p>
          <p className="text-xs text-gray-400 mt-1">Mulai rilis paket baru untuk penawaran siswa.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse text-xs border-none">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-extrabold uppercase tracking-wider">
                <th className="p-4">Kode Paket</th>
                <th className="p-4">Nama Penawaran</th>
                <th className="p-4">Program Kurikulum</th>
                <th className="p-4 text-center">Durasi Langganan</th>
                <th className="p-4 text-right">Harga Resmi</th>
                <th className="p-4 text-center">Pagu Murid</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="p-4 font-mono font-extrabold text-indigo-600 tracking-wider">
                    {item.package_code}
                  </td>
                  <td className="p-4">
                    <div className="font-extrabold text-gray-950 text-sm">{item.package_name}</div>
                    <div className="text-gray-400 text-[10px] mt-0.5 truncate max-w-xs">{item.description || '-'}</div>
                  </td>
                  <td className="p-4 font-bold text-gray-700">
                    {item.program_name || <span className="text-gray-300 italic">Umum / Free program</span>}
                  </td>
                  <td className="p-4 text-center">
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-indigo-50 border border-indigo-100 font-extrabold text-indigo-700 tracking-tight font-sans">
                      <Calendar size={11} /> {item.duration} {item.duration_unit}
                    </span>
                  </td>
                  <td className="p-4 text-right font-mono font-extrabold text-gray-950 text-sm">
                    Rp {item.price.toLocaleString()}
                  </td>
                  <td className="p-4 text-center font-bold text-gray-600">
                    {item.max_students ? `${item.max_students} Siswa max` : 'Bebas / No limit'}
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
                    <div className="flex items-center justify-center gap-1.5 font-sans">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md border border-blue-200"
                        title="Edit Paket"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-md border border-red-200"
                        title="Hapus Paket"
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
              {modalMode === 'create' ? 'Buat Paket Komersial' : 'Edit Informasi Paket'}
            </h2>

            {errorMsg && (
              <div className="bg-red-50 text-red-700 text-xs font-bold border border-red-200 p-2.5 rounded-lg mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Kode Paket</label>
                  <input
                    type="text"
                    value={packageCode}
                    onChange={(e) => setPackageCode(e.target.value)}
                    className="w-full text-xs font-mono font-bold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100 uppercase"
                    placeholder="PKG-TOEFL-REG"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Nama Paket</label>
                  <input
                    type="text"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    placeholder="TOEFL Regular, Kids Premium"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1 font-sans">Deskripsi Paket</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                  placeholder="Keterangan program kursus ini..."
                />
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Pilih Program Terkait</label>
                <select
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                >
                  <option value="">Umum / Tanpa Program Spesifik</option>
                  {programs.map(p => (
                    <option key={p.id} value={p.id}>{p.title} ({p.program_code})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Durasi</label>
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                    placeholder="3"
                    min="1"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Satuan</label>
                  <select
                    value={durationUnit}
                    onChange={(e) => setDurationUnit(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                  >
                    <option value="Months">Months</option>
                    <option value="Weeks">Weeks</option>
                    <option value="Days">Days</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Nominal Harga (IDR)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                    placeholder="1500000"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Limit Kelas (Opsional)</label>
                  <input
                    type="number"
                    value={maxStudents}
                    onChange={(e) => setMaxStudents(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                    placeholder="20"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1 font-sans">Status Penawaran</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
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
