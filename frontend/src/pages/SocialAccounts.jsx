import { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Wifi, WifiOff, Trash2, ExternalLink } from 'lucide-react';

const PLATFORMS = ['FACEBOOK', 'INSTAGRAM', 'YOUTUBE', 'TIKTOK', 'LINKEDIN', 'TWITTER', 'PINTEREST', 'THREADS'];
const PLATFORM_COLORS = { FACEBOOK: 'bg-blue-600', INSTAGRAM: 'bg-gradient-to-br from-purple-600 to-pink-500', YOUTUBE: 'bg-red-600', TIKTOK: 'bg-gray-800', LINKEDIN: 'bg-blue-700', TWITTER: 'bg-sky-500', PINTEREST: 'bg-red-700', THREADS: 'bg-gray-700' };

export default function SocialAccounts() {
    const [accounts, setAccounts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ platform: 'INSTAGRAM', accountName: '', username: '' });

    useEffect(() => { api.getAccounts().then(setAccounts).catch(console.error); }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        const account = await api.createAccount(form);
        setAccounts([account, ...accounts]);
        setShowForm(false);
        setForm({ platform: 'INSTAGRAM', accountName: '', username: '' });
    };

    const handleDelete = async (id) => {
        await api.deleteAccount(id);
        setAccounts(accounts.filter(a => a.id !== id));
    };

    const toggleConnect = async (account) => {
        const updated = await api.updateAccount(account.id, { isConnected: !account.isConnected });
        setAccounts(accounts.map(a => a.id === updated.id ? updated : a));
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Social Accounts</h1>
                    <p className="text-sm text-gray-400 mt-1">Manage your connected platforms</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Connect Account
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleCreate} className="card space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <label className="text-xs font-medium text-gray-400 mb-1.5 block">Platform</label>
                            <select className="input" value={form.platform} onChange={e => setForm({ ...form, platform: e.target.value })}>
                                {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-400 mb-1.5 block">Account Name</label>
                            <input className="input" placeholder="My Brand" value={form.accountName} onChange={e => setForm({ ...form, accountName: e.target.value })} required />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-400 mb-1.5 block">Username</label>
                            <input className="input" placeholder="@username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="btn-primary">Connect</button>
                        <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {accounts.map(a => (
                    <div key={a.id} className="card-hover">
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`w-10 h-10 ${PLATFORM_COLORS[a.platform] || 'bg-gray-600'} rounded-xl flex items-center justify-center text-white text-xs font-bold`}>
                                {a.platform.slice(0, 2)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-white truncate">{a.accountName}</p>
                                <p className="text-xs text-gray-500">@{a.username}</p>
                            </div>
                            <span className={a.isConnected ? 'badge-green' : 'badge-red'}>
                                {a.isConnected ? <><Wifi className="w-3 h-3 mr-1" /> Connected</> : <><WifiOff className="w-3 h-3 mr-1" /> Offline</>}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                            <div className="p-2.5 bg-surface-700/30 rounded-xl text-center">
                                <p className="text-lg font-bold text-white">{(a.followers || 0).toLocaleString()}</p>
                                <p className="text-[10px] text-gray-500 uppercase">Followers</p>
                            </div>
                            <div className="p-2.5 bg-surface-700/30 rounded-xl text-center">
                                <p className="text-lg font-bold text-white">{a.engagement || 0}%</p>
                                <p className="text-[10px] text-gray-500 uppercase">Engagement</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => toggleConnect(a)} className="btn-secondary flex-1 text-xs">{a.isConnected ? 'Disconnect' : 'Reconnect'}</button>
                            <button onClick={() => handleDelete(a.id)} className="btn-danger px-3"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
