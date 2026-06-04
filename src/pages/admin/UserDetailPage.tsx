import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import { ArrowLeft, User, Shield, BookOpen, Heart, MapPin, CheckCircle, AlertCircle, Save, Phone, EyeOff, UserMinus, UserCheck, Upload, Trash2, Check, X, Camera } from 'lucide-react';

export default function UserDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState('identity');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const [userData, setUserData] = useState<any>(null);

    // Form states for Identity Edit
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [role, setRole] = useState('');
    const [status, setStatus] = useState('');

    const [uploading, setUploading] = useState(false);

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 2 * 1024 * 1024) {
            setErrorMessage("Image file size exceeds limit of 2MB.");
            return;
        }

        setUploading(true);
        setSuccessMessage('');
        setErrorMessage('');

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const base64String = reader.result as string;
            
            fetch(`/api/users/${id}/photo`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: base64String })
            })
            .then(res => {
                if (!res.ok) throw new Error("Unsupported image or transmission failure.");
                return res.json();
            })
            .then(data => {
                setUploading(false);
                if (data.success) {
                    setSuccessMessage("Profile photo uploaded and approved successfully!");
                    fetchUserDetail();
                } else {
                    setErrorMessage(data.error || "Failed to upload photo.");
                }
            })
            .catch(err => {
                setUploading(false);
                setErrorMessage(err.message || "Failed to upload photo.");
            });
        };
    };

    const handlePhotoDelete = () => {
        if (!confirm("Are you sure you want to delete this user's profile photo?")) return;
        
        setUploading(true);
        setSuccessMessage('');
        setErrorMessage('');

        fetch(`/api/users/${id}/photo`, {
            method: 'DELETE'
        })
        .then(res => res.json())
        .then(data => {
            setUploading(false);
            if (data.success) {
                setSuccessMessage("Profile photo deleted successfully.");
                fetchUserDetail();
            } else {
                setErrorMessage(data.error || "Failed to delete photo.");
            }
        })
        .catch(err => {
            setUploading(false);
            setErrorMessage("Failed to connect to directory registry.");
        });
    };

    const handlePhotoStatusChange = (newStatus: 'APPROVED' | 'REJECTED') => {
        setUploading(true);
        setSuccessMessage('');
        setErrorMessage('');

        fetch(`/api/users/${id}/photo/status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        })
        .then(res => res.json())
        .then(data => {
            setUploading(false);
            if (data.success) {
                setSuccessMessage(`Photo review completed: status updated to ${newStatus}.`);
                fetchUserDetail();
            } else {
                setErrorMessage(data.error || "Failed to update review status.");
            }
        })
        .catch(err => {
            setUploading(false);
            setErrorMessage("Moderation workflow failed to execute.");
        });
    };

    const fetchUserDetail = () => {
        setLoading(true);
        fetch(`/api/users/${id}`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to load user details");
                return res.json();
            })
            .then(data => {
                setUserData(data);
                
                // Set editable variables
                if (data.user) {
                    setFullName(data.user.full_name || '');
                    setEmail(data.user.email || '');
                    setWhatsapp(data.user.whatsapp || '');
                    setRole(data.user.role || 'ROLE_STUDENT');
                    setStatus(data.user.status || 'ACTIVE');
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setErrorMessage("We could not fetch details for this student.");
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchUserDetail();
    }, [id]);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setSuccessMessage('');
        setErrorMessage('');

        fetch(`/api/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                full_name: fullName,
                email,
                whatsapp,
                role,
                status
            })
        })
        .then(res => res.json())
        .then(data => {
            setSaving(false);
            if (data.success) {
                setSuccessMessage("Changes updated and audit log entry created successfully!");
                // Refresh data to show changes
                fetchUserDetail();
            } else {
                setErrorMessage(data.error || "An error occurred while updating.");
            }
        })
        .catch(err => {
            setSaving(false);
            setErrorMessage("Failed to process transaction. Check details and try again.");
        });
    };

    if (loading) {
        return (
            <PortalLayout>
                <div className="p-12 text-center text-gray-500 text-sm">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                    Retrieving full auditing files...
                </div>
            </PortalLayout>
        );
    }

    if (!userData || !userData.user) {
        return (
            <PortalLayout>
                <div className="p-8 text-center max-w-xl mx-auto">
                    <AlertCircle className="mx-auto text-red-500 mb-4" size={48} />
                    <h2 className="text-xl font-bold mb-2">Audit Registry Error</h2>
                    <p className="text-gray-600 mb-6">{errorMessage || 'User file could not are located inside our primary ledger records.'}</p>
                    <Link to="/app/users" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded">
                        Return to Directory
                    </Link>
                </div>
            </PortalLayout>
        );
    }

    // Deliverable 5: Audit compliance logic
    const compliancePct = userData.user.profile_completion_percentage || 0;
    const isCompliant = compliancePct === 100;
    
    const missingSections: string[] = [];
    if (!userData.profile) missingSections.push("Personal Profile (Birth Date / Birth Gender)");
    if (!userData.academic) missingSections.push("Academic History (Education / Institution)");
    if (!userData.guardian) missingSections.push("Guardian contacts (Relationship / Contact)");
    if (!userData.address) missingSections.push("Address Details (Street / City / ZIP Code)");

    const tabs = [
        { id: 'identity', label: 'Identity Information', icon: Shield },
        { id: 'profile', label: 'Personal profile', icon: User },
        { id: 'academic', label: 'Academic Setup', icon: BookOpen },
        { id: 'guardian', label: 'Guardian Info', icon: Heart },
        { id: 'address', label: 'Address Details', icon: MapPin },
    ];

    return (
        <PortalLayout>
            <div className="mb-6">
                <Link to="/app/users" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 font-semibold mb-4 transition">
                    <ArrowLeft size={16} /> Back to User Directory
                </Link>
                
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white p-6 rounded-lg border border-gray-300 shadow-sm">
                    <div className="flex items-center gap-4">
                        {userData.profile?.profile_photo_path && userData.profile?.photo_status === 'APPROVED' ? (
                            <img 
                                src={userData.profile.profile_photo_path} 
                                alt={fullName} 
                                className="h-14 w-14 rounded-full object-cover border-2 border-indigo-200 shadow-sm" 
                                referrerPolicy="no-referrer"
                            />
                        ) : (
                            <div className="h-14 w-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xl border-2 border-indigo-200 uppercase">
                                {fullName.substring(0, 2)}
                            </div>
                        )}
                        <div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <h1 className="text-2xl font-bold text-gray-900">{fullName}</h1>
                                <span className={`px-2 py-0.5 text-xs font-semibold rounded uppercase ${
                                    role === 'ROLE_SUPER_ADMIN' ? 'bg-red-100 text-red-800' :
                                    role === 'ROLE_OWNER' ? 'bg-purple-100 text-purple-800' :
                                    role === 'ROLE_TEACHER' ? 'bg-blue-100 text-blue-800' :
                                    role === 'ROLE_STUDENT' ? 'bg-emerald-100 text-emerald-800' :
                                    role === 'ROLE_PARENT' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100'
                                }`}>
                                    {role.replace('ROLE_', '')}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">Registered: {new Date(userData.user.created_at).toLocaleDateString()}</p>
                        </div>
                    </div>

                    {/* Deliverable 5: Audit Widget */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 border-t lg:border-t-0 pt-4 lg:pt-0">
                        <div className="text-center sm:text-right">
                            <span className="text-xs uppercase tracking-wider text-gray-400 font-bold block">Profile Audit Status</span>
                            <div className="flex items-center gap-2 justify-center sm:justify-end mt-1">
                                {isCompliant ? (
                                    <span className="inline-flex items-center gap-1 text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-md">
                                        <CheckCircle size={14} /> Completed
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1 text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-md">
                                        <AlertCircle size={14} /> Incomplete
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Audit Completion Circular Indicator */}
                        <div className="relative flex items-center justify-center">
                            <div className="h-16 w-16 rounded-full border border-gray-200 shadow-inner flex flex-col justify-center items-center bg-indigo-50">
                                <span className="text-base font-extrabold text-indigo-700">{compliancePct}%</span>
                                <span className="text-[9px] uppercase tracking-wider text-gray-400 -mt-1">Done</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {successMessage && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded text-green-800 text-sm flex items-center gap-2">
                    <CheckCircle size={18} />
                    {successMessage}
                </div>
            )}

            {errorMessage && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded text-red-800 text-sm flex items-center gap-2">
                    <AlertCircle size={18} />
                    {errorMessage}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* Left side column: Photo, Edit & Role controls */}
                <div className="lg:col-span-1 space-y-6">
                    {/* PROFILE PHOTO ADMINISTRATION WIDGET */}
                    <div className="bg-white p-6 rounded-lg border border-gray-300 shadow-sm">
                        <div className="flex items-center justify-between border-b pb-3 mb-4 bg-white">
                            <h2 className="text-xs font-extrabold text-gray-900 uppercase tracking-widest flex items-center gap-1.5">
                                <Camera size={16} className="text-indigo-600" /> Profile Photo Admin
                            </h2>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            {userData.profile?.profile_photo_path ? (
                                <div className="relative group">
                                    <img 
                                        src={userData.profile.profile_photo_path} 
                                        alt={fullName} 
                                        className="h-32 w-32 rounded-xl object-cover border border-gray-300 shadow-sm transition group-hover:opacity-90" 
                                        referrerPolicy="no-referrer"
                                    />
                                    {userData.profile.photo_status === 'APPROVED' && (
                                        <span className="absolute bottom-2 right-2 bg-green-500 text-white p-1 rounded-full shadow-md">
                                            <Check size={14} />
                                        </span>
                                    )}
                                    {userData.profile.photo_status === 'REJECTED' && (
                                        <span className="absolute bottom-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-md">
                                            <X size={14} />
                                        </span>
                                    )}
                                </div>
                            ) : (
                                <div className="h-32 w-32 rounded-xl bg-gray-50 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 p-2">
                                    <Camera size={28} className="mb-1 text-gray-300" />
                                    <span className="text-[10px] uppercase font-extrabold text-gray-400">no active image</span>
                                </div>
                            )}

                            {/* Status label under photo */}
                            <div className="mt-3 w-full">
                                {userData.profile?.profile_photo_path ? (
                                    <div className="space-y-1">
                                        <div className="flex items-center justify-center gap-1">
                                            <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded border ${
                                                userData.profile.photo_status === 'APPROVED' ? 'bg-green-100 text-green-800 border-green-200' :
                                                userData.profile.photo_status === 'REJECTED' ? 'bg-red-100 text-red-800 border-red-200' :
                                                'bg-amber-100 text-amber-800 border-amber-200'
                                            }`}>
                                                {userData.profile.photo_status || 'PENDING_REVIEW'}
                                            </span>
                                        </div>
                                        <span className="text-[9px] text-gray-400 block">
                                            Uploaded: {userData.profile.photo_uploaded_at ? new Date(userData.profile.photo_uploaded_at).toLocaleString() : 'N/A'}
                                        </span>
                                    </div>
                                ) : (
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No photo in workspace directory</span>
                                )}
                            </div>

                            {/* Upload / Replace Actions */}
                            <div className="w-full mt-5 space-y-2.5">
                                <div className="flex gap-2 justify-center">
                                    <label className={`flex-1 inline-flex items-center justify-center gap-1.5 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-700 text-xs font-bold py-2 px-3 rounded-md cursor-pointer transition ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                                        <Upload size={14} />
                                        <span>{userData.profile?.profile_photo_path ? 'Replace Image' : 'Upload Image'}</span>
                                        <input 
                                            type="file" 
                                            accept="image/png, image/jpeg, image/jpg, image/webp" 
                                            className="hidden" 
                                            onChange={handlePhotoUpload}
                                            disabled={uploading}
                                        />
                                    </label>
                                    
                                    {userData.profile?.profile_photo_path && (
                                        <button 
                                            onClick={handlePhotoDelete}
                                            disabled={uploading}
                                            className="inline-flex items-center justify-center bg-red-50 border border-red-200 hover:bg-red-100 text-red-700 p-2 rounded-md transition disabled:opacity-50"
                                            title="Delete Image"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    )}
                                </div>

                                {/* Approvals and review actions logic for Administrator */}
                                {userData.profile?.profile_photo_path && userData.profile.photo_status !== 'APPROVED' && (
                                    <button 
                                        onClick={() => handlePhotoStatusChange('APPROVED')}
                                        disabled={uploading}
                                        className="w-full inline-flex items-center justify-center gap-1 bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-2 px-3 rounded-md shadow-sm transition disabled:opacity-50"
                                    >
                                        <Check size={14} /> Approve Photo
                                    </button>
                                )}

                                {userData.profile?.profile_photo_path && userData.profile.photo_status !== 'REJECTED' && (
                                    <button 
                                        onClick={() => handlePhotoStatusChange('REJECTED')}
                                        disabled={uploading}
                                        className="w-full inline-flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 px-3 rounded-md shadow-sm transition disabled:opacity-50"
                                    >
                                        <X size={14} /> Reject Photo
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* EXISTING EDIT FORMS: Core Controls & Escalation */}
                    <div className="bg-white p-6 rounded-lg border border-gray-300 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 border-b pb-3 mb-4">Core Controls & Escalation</h2>
                    <form onSubmit={handleSave} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                            <input 
                                type="text" 
                                required
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 outline-none"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Email Coordinates</label>
                            <input 
                                type="email" 
                                required
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 outline-none"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">WhatsApp Broadcast Link</label>
                            <input 
                                type="text" 
                                required
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 outline-none"
                                value={whatsapp}
                                onChange={(e) => setWhatsapp(e.target.value)}
                            />
                        </div>

                        {/* Deliverable 4: Role Assignment Selector */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Assigned Authorization Role</label>
                            <select 
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 outline-none bg-white"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="ROLE_SUPER_ADMIN">ROLE_SUPER_ADMIN (Technical Admin)</option>
                                <option value="ROLE_OWNER">ROLE_OWNER (Business Owner)</option>
                                <option value="ROLE_TEACHER">ROLE_TEACHER (Learning Instructor)</option>
                                <option value="ROLE_STUDENT">ROLE_STUDENT (Consuming Student)</option>
                                <option value="ROLE_PARENT">ROLE_PARENT (Monitoring Parent)</option>
                            </select>
                        </div>

                        {/* Status Change Selector */}
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Account Lifeline Status</label>
                            <select 
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 outline-none bg-white"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="ACTIVE">ACTIVE</option>
                                <option value="PENDING_VERIFICATION">PENDING_VERIFICATION</option>
                                <option value="DEACTIVATED">DEACTIVATED (Deactivated Access)</option>
                            </select>
                        </div>

                        <div className="pt-2">
                            <button 
                                type="submit"
                                disabled={saving}
                                className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded transition text-sm shadow-sm disabled:bg-indigo-400"
                            >
                                <Save size={16} /> 
                                {saving ? "Updating records..." : "Apply Identity Changes"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

                {/* Right side tab view options */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Deliverable 5: List Audit Violations / Missing Sections if not compliant */}
                    {!isCompliant && (
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
                            <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2 mb-2">
                                <AlertCircle size={16} /> Profile Registration Compliance Report
                            </h3>
                            <p className="text-xs text-amber-700 mb-3">
                                Every student must maintain 100% profile completeness to pass enrollment parameters. The following modules are missing files in our physical database:
                            </p>
                            <ul className="list-disc pl-5 text-xs text-amber-800 space-y-1">
                                {missingSections.map((sec, idx) => (
                                    <li key={idx} className="font-semibold">{sec}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Tab Navigation Menu */}
                    <div className="bg-white rounded-lg border border-gray-300 shadow-sm overflow-hidden">
                        <div className="flex border-b border-gray-200 overflow-x-auto">
                            {tabs.map(tab => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-1.5 py-4 px-5 text-xs font-semibold uppercase tracking-wider border-b-2 whitespace-nowrap transition ${
                                            activeTab === tab.id 
                                            ? 'border-indigo-600 text-indigo-700 bg-gray-50' 
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                        }`}
                                    >
                                        <Icon size={14} />
                                        {tab.id === 'identity' ? 'Identity & Tech' : tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="p-6">
                            {/* Tab 1: Identity Info */}
                            {activeTab === 'identity' && (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <span className="text-xs uppercase tracking-wider text-gray-400 block font-bold">Encrypted Registration ID</span>
                                            <span className="text-sm font-mono text-gray-800 block mt-1 bg-gray-50 p-2 rounded border">User_{userData.user.id}</span>
                                        </div>
                                        <div>
                                            <span className="text-xs uppercase tracking-wider text-gray-400 block font-bold">Email verified?</span>
                                            <span className={`text-xs inline-flex items-center gap-1 font-semibold rounded px-2.5 py-1 mt-1 border ${
                                                userData.user.is_verified ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                                            }`}>
                                                {userData.user.is_verified ? "VERIFIED PROTOCOL" : "UNVERIFIED PROTOCOL"}
                                            </span>
                                        </div>
                                    </div>
                                    <hr className="border-gray-200" />
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Technical Audit Details</h4>
                                        <p className="text-xs text-gray-600">
                                            This registration belongs to the system database environment. Future audits of authentication events can be retrieved using our primary operational log panel.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Tab 2: Profile Info */}
                            {activeTab === 'profile' && (
                                <div>
                                    {userData.profile ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="bg-gray-50 p-4 rounded border">
                                                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Birth Date</span>
                                                <span className="text-sm font-semibold text-gray-900 block mt-1">{new Date(userData.profile.birth_date).toLocaleDateString()}</span>
                                            </div>
                                            <div className="bg-gray-50 p-4 rounded border">
                                                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Gender Identity</span>
                                                <span className="text-sm font-semibold text-gray-900 block mt-1 uppercase">{userData.profile.gender || 'Not Specified'}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p-6 text-center text-gray-500 text-sm border-2 border-dashed rounded bg-gray-50">
                                            No personal profile information found inside active database folders.
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Tab 3: Academic Setup */}
                            {activeTab === 'academic' && (
                                <div>
                                    {userData.academic ? (
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div className="bg-gray-50 p-4 rounded border">
                                                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Latest Education</span>
                                                <span className="text-sm font-semibold text-gray-900 block mt-1">{userData.academic.latest_education || 'Unknown'}</span>
                                            </div>
                                            <div className="bg-gray-50 p-4 rounded border col-span-2">
                                                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Institution Name</span>
                                                <span className="text-sm font-semibold text-gray-900 block mt-1">{userData.academic.institution || 'None'}</span>
                                            </div>
                                            <div className="bg-gray-50 p-4 rounded border col-span-3">
                                                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Major Specialization</span>
                                                <span className="text-sm font-semibold text-gray-900 block mt-1">{userData.academic.major || 'None'}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p-6 text-center text-gray-500 text-sm border-2 border-dashed rounded bg-gray-50">
                                            No academic details recorded for this profile yet.
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Tab 4: Guardian Info */}
                            {activeTab === 'guardian' && (
                                <div>
                                    {userData.guardian ? (
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="bg-gray-50 p-4 rounded border">
                                                    <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Guardian Full Name</span>
                                                    <span className="text-sm font-semibold text-gray-900 block mt-1">{userData.guardian.name || 'Not filled'}</span>
                                                </div>
                                                <div className="bg-gray-50 p-4 rounded border">
                                                    <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Relationship Connection</span>
                                                    <span className="text-sm font-semibold text-gray-900 block mt-1 capitalize">{userData.guardian.relationship || 'Not filled'}</span>
                                                </div>
                                            </div>
                                            <div className="bg-gray-50 p-4 rounded border flex items-center justify-between">
                                                <div>
                                                    <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Guardian WhatsApp number</span>
                                                    <span className="text-sm font-semibold text-gray-900 block mt-1">{userData.guardian.whatsapp || 'Not filled'}</span>
                                                </div>
                                                {userData.guardian.whatsapp && (
                                                    <a 
                                                        href={`https://wa.me/${userData.guardian.whatsapp.replace(/\D/g, '')}`} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded border border-indigo-200 transition"
                                                    >
                                                        <Phone size={14} /> Contact via Chat
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p-6 text-center text-gray-500 text-sm border-2 border-dashed rounded bg-gray-50">
                                            No guardian information recorded inside active database folders.
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Tab 5: Address Details */}
                            {activeTab === 'address' && (
                                <div>
                                    {userData.address ? (
                                        <div className="space-y-4">
                                            <div className="bg-gray-50 p-4 rounded border">
                                                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Street Address Details</span>
                                                <span className="text-sm font-semibold text-gray-800 block mt-1">{userData.address.street || 'Not specified'}</span>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                <div className="bg-gray-50 p-4 rounded border">
                                                    <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">City Residence</span>
                                                    <span className="text-sm font-semibold text-gray-900 block mt-1">{userData.address.city || 'None'}</span>
                                                </div>
                                                <div className="bg-gray-50 p-4 rounded border">
                                                    <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">Province Territory</span>
                                                    <span className="text-sm font-semibold text-gray-900 block mt-1">{userData.address.province || 'None'}</span>
                                                </div>
                                                <div className="bg-gray-50 p-4 rounded border">
                                                    <span className="text-xs uppercase tracking-widest text-gray-400 font-bold block">ZIP Postal Code</span>
                                                    <span className="text-sm font-semibold text-gray-900 block mt-1 font-mono">{userData.address.postal_code || 'None'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p-6 text-center text-gray-500 text-sm border-2 border-dashed rounded bg-gray-50">
                                            No registered home addresses configured on database files.
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </PortalLayout>
    );
}
