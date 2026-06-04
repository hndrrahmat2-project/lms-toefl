import React, { useState, useEffect } from 'react';
import PortalLayout from '../../components/PortalLayout';
import { Search, Plus, Filter, Edit2, Trash2, Calendar, FileCheck, CheckCircle, XCircle, Inbox, Tag } from 'lucide-react';

export default function PaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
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
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [amount, setAmount] = useState('1500000');
  const [paymentMethod, setPaymentMethod] = useState('BANK_TRANSFER');
  const [status, setStatus] = useState('PENDING');
  const [paymentDate, setPaymentDate] = useState('');
  const [proofOfPayment, setProofOfPayment] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const resP = await fetch('/api/payments', { headers });
      const dataP = await resP.json();
      if (dataP.success) setPayments(dataP.data);

      const resE = await fetch('/api/enrollments', { headers });
      const dataE = await resE.json();
      if (dataE.success) setEnrollments(dataE.data);

    } catch (e) {
      console.error(e);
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
    setInvoiceNumber(`INV-${Date.now().toString().slice(-6)}`);
    
    // Auto populate amount if enrollment is chosen
    const firstEnr = enrollments[0];
    if (firstEnr) {
      const fullPackagePrice = firstEnr.price || 1500000;
      setAmount(fullPackagePrice.toString());
    } else {
      setAmount('1500000');
    }

    setPaymentMethod('BANK_TRANSFER');
    setStatus('PENDING');
    setPaymentDate(new Date().toISOString().split('T')[0]);
    setProofOfPayment('');
    setNotes('');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleEnrollmentChange = (eId: string) => {
    setEnrollmentId(eId);
    const chosen = enrollments.find(e => e.id.toString() === eId);
    if (chosen) {
      // Find package details
      setAmount(chosen.package_price ? chosen.package_price.toString() : '1500000');
    }
  };

  const openEditModal = (item: any) => {
    setModalMode('edit');
    setActiveId(item.id);
    setEnrollmentId(item.enrollment_id.toString());
    setInvoiceNumber(item.invoice_number);
    setAmount(item.amount.toString());
    setPaymentMethod(item.payment_method);
    setStatus(item.status);
    setPaymentDate(item.payment_date ? item.payment_date.split('T')[0] : '');
    setProofOfPayment(item.proof_of_payment || '');
    setNotes(item.notes || '');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollmentId || !invoiceNumber || !amount || !paymentDate) {
      setErrorMsg('Pendaftaran, Invoice No., Jumlah, dan Tanggal wajib diisi.');
      return;
    }

    const payload = {
      enrollment_id: parseInt(enrollmentId),
      invoice_number: invoiceNumber,
      amount: parseFloat(amount),
      payment_method: paymentMethod,
      status,
      payment_date: paymentDate,
      proof_of_payment: proofOfPayment,
      notes
    };

    try {
      const url = modalMode === 'create' ? '/api/payments' : `/api/payments/${activeId}`;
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
        setErrorMsg(data.error || 'Gagal menyimpan transaksi pembayaran.');
      }
    } catch (e) {
      setErrorMsg('Terjadi kesalahan jaringan.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Yakin ingin menghapus kuitansi pembayaran ini?')) return;
    try {
      const res = await fetch(`/api/payments/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      } else {
        alert(data.error || 'Gagal menghapus transaksi.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleQuickApprove = async (item: any, newStatus: string) => {
    try {
      const res = await fetch(`/api/payments/${item.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          ...item,
          status: newStatus
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
      } else {
        alert(data.error || 'Gagal memverifikasi transaksi.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filtered = payments.filter(item => {
    const term = search.toLowerCase();
    const nameMatch = item.student_name?.toLowerCase().includes(term) || item.invoice_number?.toLowerCase().includes(term) || item.payment_method?.toLowerCase().includes(term);
    const statusMatch = statusFilter ? item.status === statusFilter : true;
    return nameMatch && statusMatch;
  });

  return (
    <PortalLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-950 tracking-tight flex items-center gap-2">
            <FileCheck className="text-indigo-600" size={26} /> Membership - Financial Payments
          </h1>
          <p className="text-xs text-gray-500 mt-1">Mengaudit mutasi masuk, bukti bayar siswa, invoice penagihan paket, serta memverifikasi kuota berlangganan.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-bold rounded-lg shadow-sm font-sans tracking-wide transition uppercase border border-indigo-700 font-sans"
        >
          <Plus size={14} /> Terbitkan Invoice Finansial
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
            placeholder="Cari nomor invoice, nama pembayar, tipe transfer..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-gray-500 border border-gray-300 rounded-lg bg-gray-50 uppercase whitespace-nowrap">
            <Filter size={14} /> Status Finansial
          </span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg py-2 px-3 text-xs font-bold text-gray-700 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          >
            <option value="">SEMUA TRANSAKSI</option>
            <option value="PAID">PAID (Lunas)</option>
            <option value="PENDING">PENDING (Ekspektasi transfer)</option>
            <option value="REJECTED">REJECTED (Gagal Verifikasi)</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs font-bold text-gray-500">Memuat mutasi keuangan...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white py-16 text-center border border-gray-300 rounded-xl shadow-sm text-gray-500">
          <Inbox size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-sm font-bold">Kwitansi transaksi kosong.</p>
          <p className="text-xs text-gray-400 mt-1">Harap catat invoice penagihan manual atau upload transfer.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden animate-fade-in">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-400 font-extrabold uppercase tracking-wider">
                <th className="p-4">No. Invoice & Tanggal</th>
                <th className="p-4">Pembayar / Wali</th>
                <th className="p-4">Paket Program</th>
                <th className="p-4 text-right">Nominal Tagihan</th>
                <th className="p-4">Channel Bayar</th>
                <th className="p-4">Bukti Mutasi (Proof)</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Aksi / Verifikasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="p-4 font-mono font-extrabold text-blue-600">
                    <div>{item.invoice_number}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                      <Calendar size={10} /> {new Date(item.payment_date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4 font-extrabold text-gray-950">
                    <div>{item.student_name}</div>
                    <div className="text-gray-400 text-[10px] lowercase">{item.student_email}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-800">{item.package_name || '-'}</div>
                    <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wide">{item.enrollment_code}</span>
                  </td>
                  <td className="p-4 text-right font-mono font-black text-gray-950">
                    Rp {item.amount.toLocaleString()}
                  </td>
                  <td className="p-4 font-bold text-gray-600 flex items-center gap-1">
                    <Tag size={12} className="text-indigo-400" /> {item.payment_method.replace('_', ' ')}
                  </td>
                  <td className="p-4">
                    {item.proof_of_payment ? (
                      <span className="inline-flex text-[10px] bg-indigo-50 border border-indigo-200 text-indigo-600 px-2 py-0.5 rounded font-bold break-all max-w-[120px] truncate" title={item.proof_of_payment}>
                        {item.proof_of_payment}
                      </span>
                    ) : (
                      <span className="text-gray-300 italic">No Upload</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${
                      item.status === 'PAID' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 animate-none' :
                      item.status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      'bg-rose-50 text-rose-700 border-rose-200'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-center font-semibold">
                    <div className="flex items-center justify-center gap-1.5 font-sans">
                      {item.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => handleQuickApprove(item, 'PAID')}
                            className="p-1 px-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded font-bold text-emerald-700 text-[9px] uppercase tracking-wider"
                          >
                            Lunas
                          </button>
                          <button
                            onClick={() => handleQuickApprove(item, 'REJECTED')}
                            className="p-1 px-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded font-bold text-rose-700 text-[9px] uppercase tracking-wider"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md border border-blue-200"
                        title="Edit Invoice"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-md border border-red-200"
                        title="Hapus Invoice"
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
              {modalMode === 'create' ? 'Terbitkan Tagihan Baru' : 'Edit Detail Transaksi'}
            </h2>

            {errorMsg && (
              <div className="bg-red-50 text-red-700 text-xs font-bold border border-red-200 p-2.5 rounded-lg mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Mencocokkan Catatan Pendaftaran</label>
                <select
                  value={enrollmentId}
                  onChange={(e) => handleEnrollmentChange(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5"
                  disabled={modalMode === 'edit'}
                >
                  {enrollments.map(e => (
                    <option key={e.id} value={e.id}>{e.student_name} - {e.package_name} ({e.enrollment_code})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Nomor Invoice</label>
                  <input
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    className="w-full text-xs font-mono font-bold text-gray-700 border border-gray-300 rounded-lg p-2.5 uppercase"
                    placeholder="INV-XXXX"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Channel Pembayaran</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5"
                  >
                    <option value="BANK_TRANSFER">BANK TRANSFER (Virtual Account)</option>
                    <option value="OVO_DAN_GOPAY">OVO / GOPAY</option>
                    <option value="CASH">CASH (Loket Akademik)</option>
                    <option value="CREDIT_CARD">KARTU KREDIT (Xendit)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Jumlah Transaksi</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                    placeholder="1500000"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Status Pembayaran</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5 focus:outline-none"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="PAID">PAID</option>
                    <option value="REJECTED">REJECTED</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Tanggal Bayar</label>
                  <input
                    type="date"
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Bukti Bayar (Ref #)</label>
                  <input
                    type="text"
                    value={proofOfPayment}
                    onChange={(e) => setProofOfPayment(e.target.value)}
                    className="w-full text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg p-2.5"
                    placeholder="Struk, No Referensi ATM..."
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-gray-400 uppercase block tracking-wider mb-1">Keterangan Finansial</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-16 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg p-2.5"
                  placeholder="Catatan tambahan pembayaran..."
                />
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
