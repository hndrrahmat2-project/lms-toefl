import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import { Search, Filter, Shield, User, ArrowRight, CheckCircle, AlertCircle, Users, UserPlus, Trash2, X } from 'lucide-react';

export default function UsersPage() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const viewParam = queryParams.get('view') || ''; // 'profiles', 'roles', or default list

    const [users, setUsers] = useState<any[]>([]);
    const [search, setSearch] = useState('');
    const [role, setRole] = useState('');
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(true);

    // Create user form states
    const [showAddModal, setShowAddModal] = useState(false);
    const [newFullName, setNewFullName] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [newWhatsapp, setNewWhatsapp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [newRole, setNewRole] = useState('ROLE_STUDENT');
    const [newStatus, setNewStatus] = useState('ACTIVE');
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [isCreating, setIsCreating] = useState(false);

    // Delete confirmation states
    const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Sync state if view changes
    useEffect(() => {
        if (viewParam === 'profiles') {
            // Focus on incomplete or pending profiles or show list
            setRole('');
            setStatus('');
        } else if (viewParam === 'roles') {
            // Maybe filter admins/teachers first or just reset
            setRole('');
            setStatus('');
        }
    }, [viewParam]);

    const fetchUsers = () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (role) params.append('role', role);
        if (status) params.append('status', status);

        fetch(`/api/users?${params.toString()}`)
            .then(res => res.json())
            .then(data => {
                setUsers(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchUsers();
    }, [search, role, status]);

    const handleCreateUser = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg('');
        setSuccessMsg('');
        setIsCreating(true);

        fetch("/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                full_name: newFullName,
                email: newEmail,
                whatsapp: newWhatsapp,
                password: newPassword,
                role: newRole,
                status: newStatus
            })
        })
        .then(async res => {
            const data = await res.json();
            setIsCreating(false);
            if (!res.ok) {
                throw new Error(data.error || "Failed to create user");
            }
            setSuccessMsg("User created successfully!");
            // Reset form
            setNewFullName('');
            setNewEmail('');
            setNewWhatsapp('');
            setNewPassword('');
            setNewRole('ROLE_STUDENT');
            setNewStatus('ACTIVE');
            // Refresh list
            fetchUsers();
            setTimeout(() => {
                setShowAddModal(false);
                setSuccessMsg('');
            }, 1000);
        })
        .catch(err => {
            setErrorMsg(err.message || "An unexpected error occurred");
            setIsCreating(false);
        });
    };

    const handleDeleteUser = (id: number) => {
        setIsDeleting(true);
        fetch(`/api/users/${id}`, {
            method: "DELETE"
        })
        .then(async res => {
            setIsDeleting(false);
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Failed to delete user");
            }
            setDeleteConfirmId(null);
            fetchUsers();
        })
        .catch(err => {
            setIsDeleting(false);
            alert(err.message || "Could not delete user account");
        });
    };

    const getRoleBadge = (roleName: string) => {
        const r = roleName || 'ROLE_STUDENT';
        switch (r) {
            case 'ROLE_SUPER_ADMIN':
                return <span className="px-2 py-1 text-xs font-semibold rounded bg-red-100 text-red-800 border border-red-200">Admin</span>;
            case 'ROLE_OWNER':
                return <span className="px-2 py-1 text-xs font-semibold rounded bg-purple-100 text-purple-800 border border-purple-200">Owner</span>;
            case 'ROLE_TEACHER':
                return <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-100 text-blue-800 border border-blue-200">Teacher</span>;
            case 'ROLE_STUDENT':
                return <span className="px-2 py-1 text-xs font-semibold rounded bg-emerald-100 text-emerald-800 border border-emerald-200">Student</span>;
            case 'ROLE_PARENT':
                return <span className="px-2 py-1 text-xs font-semibold rounded bg-amber-100 text-amber-800 border border-amber-200">Parent</span>;
            default:
                return <span className="px-2 py-1 text-xs font-semibold rounded bg-gray-100 text-gray-800">{r}</span>;
        }
    };

    const getStatusBadge = (s: string) => {
        switch (s) {
            case 'ACTIVE':
                return <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded bg-green-50 text-green-700 border border-green-200"><CheckCircle size={12} /> Active</span>;
            case 'PENDING_VERIFICATION':
                return <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded bg-yellow-50 text-yellow-700 border border-yellow-200"><AlertCircle size={12} /> Pending</span>;
            case 'DEACTIVATED':
                return <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded bg-red-50 text-red-700 border border-red-200">Deactivated</span>;
            default:
                return <span className="px-2 py-1 text-xs font-semibold rounded bg-gray-50 text-gray-700 border border-gray-200">{s}</span>;
        }
    };

    return (
        <PortalLayout>
            <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                        {viewParam === 'profiles' ? 'User Profiles Detail Level' : viewParam === 'roles' ? 'System Roles & Access List' : 'User Directory'}
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        {viewParam === 'profiles' 
                          ? 'Audit academic background, address details, and parent/guardian setups.'
                          : viewParam === 'roles'
                          ? 'Assign custom operational capabilities and administrative boundaries.'
                          : 'Manage application logins, user identity fields, roles, verification statuses, and life-cycle events.'}
                    </p>
                </div>
                <button
                    onClick={() => {
                        setShowAddModal(true);
                        setErrorMsg('');
                        setSuccessMsg('');
                    }}
                    className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded shadow-sm text-sm font-bold transition self-start md:self-auto cursor-pointer"
                >
                    <UserPlus size={16} /> Create User Account
                </button>
            </div>

            {/* Main stats counters directly integrated for high readability */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-4 py-5 rounded-lg border border-gray-300 shadow-sm flex items-center justify-between">
                    <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">Filtered Count</div>
                        <div className="text-2xl font-bold text-indigo-600 mt-1">{users.length} Users</div>
                    </div>
                    <div className="p-3 bg-indigo-50 rounded-full text-indigo-600">
                        <Users size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 py-5 rounded-lg border border-gray-300 shadow-sm flex items-center justify-between">
                    <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">Complete Profiles</div>
                        <div className="text-2xl font-bold text-green-600 mt-1">
                            {users.filter(u => u.profile_completion_percentage === 100).length}
                        </div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-full text-green-600">
                        <CheckCircle size={20} />
                    </div>
                </div>
                <div className="bg-white p-4 py-5 rounded-lg border border-gray-300 shadow-sm flex items-center justify-between">
                    <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">Awaiting Verification</div>
                        <div className="text-2xl font-bold text-amber-600 mt-1">
                            {users.filter(u => u.status === 'PENDING_VERIFICATION').length}
                        </div>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-full text-amber-600">
                        <AlertCircle size={20} />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-300 shadow-sm overflow-hidden mb-6">
                {/* Filter / Search header */}
                <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-col md:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by full name, email or WHATSAPP number..."
                            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none text-sm"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                        {/* Role filter */}
                        <div className="flex items-center gap-1">
                            <span className="text-xs font-medium text-gray-500 flex items-center gap-1"><Shield size={14} /> Role:</span>
                            <select
                                className="border border-gray-300 rounded px-2 py-1.5 text-xs outline-none bg-white focus:border-indigo-600"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="">All Roles</option>
                                <option value="ROLE_SUPER_ADMIN">Admin</option>
                                <option value="ROLE_OWNER">Owner</option>
                                <option value="ROLE_TEACHER">Teacher</option>
                                <option value="ROLE_STUDENT">Student</option>
                                <option value="ROLE_PARENT">Parent</option>
                            </select>
                        </div>

                        {/* Status filter */}
                        <div className="flex items-center gap-1">
                            <span className="text-xs font-medium text-gray-500 flex items-center gap-1"><Filter size={14} /> Status:</span>
                            <select
                                className="border border-gray-300 rounded px-2 py-1.5 text-xs outline-none bg-white focus:border-indigo-600"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="">All Statuses</option>
                                <option value="ACTIVE">Active</option>
                                <option value="PENDING_VERIFICATION">Pending Verification</option>
                                <option value="DEACTIVATED">Deactivated</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Table list */}
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-12 text-center text-gray-500 text-sm">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                            Loading user directory...
                        </div>
                    ) : users.length === 0 ? (
                        <div className="p-12 text-center text-gray-500 text-sm">
                            No users found matching the filter query. Try modifying your criteria.
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100 border-b border-gray-200 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                    <th className="p-4 py-3">UID</th>
                                    <th className="p-4 py-3">Name</th>
                                    <th className="p-4 py-3">Contact</th>
                                    <th className="p-4 py-3 text-center">Auth Role</th>
                                    <th className="p-4 py-3 text-center">Completion</th>
                                    <th className="p-4 py-3">Status</th>
                                    <th className="p-4 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-sm">
                                {users.map((row) => {
                                    const percent = row.profile_completion_percentage || 0;
                                    return (
                                        <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4 font-mono text-xs text-gray-400">#{row.id}</td>
                                            <td className="p-4">
                                                <div className="font-semibold text-gray-900">{row.full_name}</div>
                                                <div className="text-xs text-gray-500">{row.email}</div>
                                            </td>
                                            <td className="p-4">
                                                <div className="text-xs text-gray-700">WhatsApp:</div>
                                                <div className="font-semibold text-gray-900">{row.whatsapp}</div>
                                            </td>
                                            <td className="p-4 text-center">
                                                {getRoleBadge(row.role)}
                                            </td>
                                            <td className="p-4">
                                                <div className="max-w-[120px] mx-auto text-center">
                                                    <div className="flex items-center justify-between text-xs mb-1">
                                                        <span className="font-semibold text-indigo-600">{percent}%</span>
                                                        <span className="text-gray-400">done</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                                                        <div 
                                                            className={`h-1.5 rounded-full ${percent === 100 ? 'bg-green-500' : 'bg-indigo-500'}`} 
                                                            style={{ width: `${percent}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4 whitespace-nowrap">
                                                {getStatusBadge(row.status)}
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link 
                                                        to={`/app/users/${row.id}`}
                                                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-md transition"
                                                    >
                                                        View Profile <ArrowRight size={12} />
                                                    </Link>

                                                    {deleteConfirmId === row.id ? (
                                                        <div className="inline-flex items-center gap-1 bg-red-50 border border-red-200 p-1 rounded">
                                                            <span className="text-[10px] text-red-600 font-bold uppercase animate-pulse px-1">Sure?</span>
                                                            <button
                                                                onClick={() => handleDeleteUser(row.id)}
                                                                className="text-[10px] bg-red-600 hover:bg-red-700 text-white px-2 py-0.5 rounded cursor-pointer font-bold"
                                                            >
                                                                Yes
                                                            </button>
                                                            <button
                                                                onClick={() => setDeleteConfirmId(null)}
                                                                className="text-[10px] bg-gray-200 hover:bg-gray-300 text-gray-700 px-2 py-0.5 rounded cursor-pointer"
                                                            >
                                                                No
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <button
                                                            onClick={() => setDeleteConfirmId(row.id)}
                                                            className="inline-flex items-center gap-1 text-xs text-red-600 bg-red-50 hover:bg-red-100 p-1.5 rounded transition cursor-pointer"
                                                            title="Delete User Account"
                                                        >
                                                            <Trash2 size={13} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Create User Slide-over/Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-white rounded-lg border border-gray-300 shadow-xl max-w-md w-full overflow-hidden">
                        <div className="bg-indigo-600 text-white px-6 py-4 flex items-center justify-between">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <UserPlus size={18} /> Create New User Account
                            </h3>
                            <button 
                                onClick={() => setShowAddModal(false)}
                                className="text-white/80 hover:text-white transition cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleCreateUser} className="p-6 space-y-4">
                            {errorMsg && (
                                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded flex items-center gap-1.5">
                                    <AlertCircle size={14} /> {errorMsg}
                                </div>
                            )}

                            {successMsg && (
                                <div className="p-3 bg-green-50 border border-green-200 text-green-800 text-xs rounded flex items-center gap-1.5">
                                    <CheckCircle size={14} /> {successMsg}
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                                <input 
                                    type="text"
                                    required
                                    placeholder="e.g. John Doe"
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                                    value={newFullName}
                                    onChange={(e) => setNewFullName(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                                <input 
                                    type="email"
                                    required
                                    placeholder="e.g. johndoe@gmail.com"
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                                    value={newEmail}
                                    onChange={(e) => setNewEmail(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">WhatsApp number</label>
                                <input 
                                    type="text"
                                    required
                                    placeholder="e.g. 6281234567890"
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                                    value={newWhatsapp}
                                    onChange={(e) => setNewWhatsapp(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Authorization Role</label>
                                <select 
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 outline-none bg-white font-semibold"
                                    value={newRole}
                                    onChange={(e) => setNewRole(e.target.value)}
                                >
                                    <option value="ROLE_STUDENT">ROLE_STUDENT (Consuming Student)</option>
                                    <option value="ROLE_TEACHER">ROLE_TEACHER (Learning Instructor)</option>
                                    <option value="ROLE_PARENT">ROLE_PARENT (Monitoring Parent)</option>
                                    <option value="ROLE_OWNER">ROLE_OWNER (Business Owner)</option>
                                    <option value="ROLE_SUPER_ADMIN">ROLE_SUPER_ADMIN (Technical Admin)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Account Lifeline Status</label>
                                <select 
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 outline-none bg-white font-semibold"
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                >
                                    <option value="ACTIVE">ACTIVE</option>
                                    <option value="PENDING_VERIFICATION">PENDING_VERIFICATION</option>
                                    <option value="DEACTIVATED">DEACTIVATED</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Secure Password</label>
                                <input 
                                    type="password"
                                    required
                                    placeholder="Enter access password"
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                />
                            </div>

                            <div className="pt-2 flex gap-3">
                                <button 
                                    type="button"
                                    onClick={() => setShowAddModal(false)}
                                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2.5 px-4 rounded transition text-sm cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    disabled={isCreating}
                                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded transition text-sm disabled:bg-indigo-400 cursor-pointer"
                                >
                                    {isCreating ? "Creating..." : "Create Account"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </PortalLayout>
    );
}
