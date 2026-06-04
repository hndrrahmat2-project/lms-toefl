
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProfileWizard() {
  const navigate = useNavigate();

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const [step, setStep] = useState(1);
  const totalSteps = 4;
  const progress = (step - 1) * 25;

  const [personal, setPersonal] = useState({ birth_date: '', gender: '' });
  const [academic, setAcademic] = useState({ latest_education: '', institution: '', major: '' });
  const [guardian, setGuardian] = useState({ name: '', relationship: '', whatsapp: '' });
  const [address, setAddress] = useState({ street: '', city: '', province: '', postal_code: '' });

  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState('');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setPhotoError("Maksimal ukuran foto adalah 2MB");
      return;
    }

    setUploadingPhoto(true);
    setPhotoError('');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64String = reader.result as string;
      
      fetch('/api/profile/photo', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ image: base64String })
      })
      .then(res => {
        if (!res.ok) throw new Error("Gagal mengunggah foto profil.");
        return res.json();
      })
      .then(data => {
        setUploadingPhoto(false);
        if (data.success) {
          setPhotoPreview(data.photo_path || base64String);
        } else {
          setPhotoError(data.error || "Gagal mengunggah.");
        }
      })
      .catch(err => {
        setUploadingPhoto(false);
        setPhotoError(err.message || "Terjadi kesalahan koneksi.");
      });
    };
  };

  const endpoints = ['/api/profile/personal', '/api/profile/academic', '/api/profile/guardian', '/api/profile/address'];
  const payloads = [personal, academic, guardian, address];

  const nextStep = async () => {
    const res = await fetch(endpoints[step - 1], {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
      body: JSON.stringify(payloads[step - 1])
    });
    if (res.ok) {
        if (step === totalSteps) navigate('/dashboard');
        else setStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Profile</h1>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
          <p className="text-right text-sm text-gray-600 mt-1">{progress}% Complete</p>
        </div>

        {/* Steps */}
        {step === 1 && (
            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
                
                {/* Optional Profile Photo Selector */}
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center gap-4">
                    <div className="relative">
                        {photoPreview ? (
                            <img src={photoPreview} alt="Preview" className="h-16 w-16 rounded-full object-cover border border-gray-300" />
                        ) : (
                            <div className="h-16 w-16 rounded-full bg-blue-50 border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 text-lg">
                                📷
                            </div>
                        )}
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Foto Profil (Opsional)</label>
                        <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handlePhotoUpload} 
                            disabled={uploadingPhoto}
                            className="text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                        />
                        {uploadingPhoto && <span className="text-[10px] text-blue-600 block mt-1">Mengunggah...</span>}
                        {photoError && <span className="text-[10px] text-red-500 block mt-1">{photoError}</span>}
                        {!photoError && !uploadingPhoto && <span className="text-[10px] text-gray-400 block mt-1">Format: PNG, JPG, WEBP. Maks: 2MB</span>}
                    </div>
                </div>

                <input type="text" placeholder="Full Name" className="w-full p-2 border border-gray-300 rounded" />
                <input type="date" value={personal.birth_date} onChange={e => setPersonal({...personal, birth_date: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
                <select value={personal.gender} onChange={e => setPersonal({...personal, gender: e.target.value})} className="w-full p-2 border border-gray-300 rounded">
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>
            </div>
        )}
        {step === 2 && (
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Academic Information</h2>
                <input type="text" placeholder="Latest Education" value={academic.latest_education} onChange={e => setAcademic({...academic, latest_education: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
                <input type="text" placeholder="Institution" value={academic.institution} onChange={e => setAcademic({...academic, institution: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
                <input type="text" placeholder="Major" value={academic.major} onChange={e => setAcademic({...academic, major: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
            </div>
        )}
         {step === 3 && (
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Guardian Information</h2>
                <input type="text" placeholder="Guardian Name" value={guardian.name} onChange={e => setGuardian({...guardian, name: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
                <input type="text" placeholder="Relationship" value={guardian.relationship} onChange={e => setGuardian({...guardian, relationship: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
                <input type="text" placeholder="WhatsApp" value={guardian.whatsapp} onChange={e => setGuardian({...guardian, whatsapp: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
            </div>
        )}
         {step === 4 && (
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Address Information</h2>
                <input type="text" placeholder="Street" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
                <input type="text" placeholder="City" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
                <input type="text" placeholder="Province" value={address.province} onChange={e => setAddress({...address, province: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
                <input type="text" placeholder="Postal Code" value={address.postal_code} onChange={e => setAddress({...address, postal_code: e.target.value})} className="w-full p-2 border border-gray-300 rounded" />
            </div>
        )}

        {/* Controls */}
        <div className="flex justify-between mt-8">
            <button onClick={prevStep} disabled={step === 1} className="px-4 py-2 border rounded-md disabled:opacity-50">Back</button>
            <button onClick={nextStep} className="px-4 py-2 bg-blue-600 text-white rounded-md">{step === totalSteps ? 'Finish' : 'Next'}</button>
        </div>
      </div>
    </div>
  );
}
