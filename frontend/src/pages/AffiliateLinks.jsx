import { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Trash2, Copy, MousePointerClick, DollarSign, TrendingUp } from 'lucide-react';

export default function AffiliateLinks() {
    const [links, setLinks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ name: '', originalUrl: '', platform: '', subId: '' });
    const [copied, setCopied] = useState(null);

    useEffect(() => { api.getLinks().then(setLinks).catch(console.error); }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        const link = await api.createLink(form);
        setLinks([link, ...links]);
        setShowForm(false);
        setForm({ name: '', originalUrl: '', platform: '', subId: '' });
    };

    const handleDelete = async (id) => {
        await api.deleteLink(id);
        setLinks(links.filter(l => l.id !== id));
    };

    const copySlug = (slug) => {
        navigator.clipboard.writeText(`${window.location.origin}/${slug}`);
        setCopied(slug);
        setTimeout(() => setCopied(null), 2000);
    };

    const totalClicks = links.reduce((s, l) => s + l.totalClicks, 0);
    const totalConversions = links.reduce((s, l) => s + l.conversions, 0);
    const totalRevenue = links.reduce((s, l) => s + l.revenue, 0);

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Affiliate Links</h1>
                    <p className="text-sm text-gray-400 mt-1">Manage cloaked links with sub-ID tracking</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> New Link
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4">
                <div className="stat-card"><div className="flex items-center gap-2"><MousePointerClick className="w-4 h-4 text-pink-400" /><span className="stat-label">Total Clicks</span></div><div className="stat-value text-2xl">{totalClicks.toLocaleString()}</div></div>
                <div className="stat-card"><div className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-400" /><span className="stat-label">Conversions</span></div><div className="stat-value text-2xl">{totalConversions}</div></div>
                <div className="stat-card"><div className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-amber-400" /><span className="stat-label">Revenue</span></div><div className="stat-value text-2xl">${totalRevenue.toLocaleString()}</div></div>
            </div>

            {showForm && (
                <form onSubmit={handleCreate} className="card space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Link Name</label><input className="input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Original URL</label><input className="input" type="url" required value={form.originalUrl} onChange={e => setForm({ ...form, originalUrl: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Platform</label><input className="input" placeholder="e.g. TikTok, Instagram" value={form.platform} onChange={e => setForm({ ...form, platform: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Sub-ID</label><input className="input" placeholder="e.g. tiktok_video_001" value={form.subId} onChange={e => setForm({ ...form, subId: e.target.value })} /></div>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="btn-primary">Create Link</button>
                        <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            )}

            <div className="space-y-3">
                {links.map(l => (
                    <div key={l.id} className="card-hover">
                        <div className="flex items-center gap-4">
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <p className="text-sm font-semibold text-white">{l.name}</p>
                                    {l.platform && <span className="badge-purple text-[10px]">{l.platform}</span>}
                                    <span className={`text-[10px] ${l.isActive ? 'badge-green' : 'badge-red'}`}>{l.isActive ? 'Active' : 'Inactive'}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-1.5">
                                    <code className="text-xs text-brand-400 bg-brand-600/10 px-2 py-0.5 rounded">/{l.cloakedSlug}</code>
                                    <button onClick={() => copySlug(l.cloakedSlug)} className="text-gray-500 hover:text-brand-400">
                                        <Copy className="w-3 h-3" />
                                    </button>
                                    {copied === l.cloakedSlug && <span className="text-[10px] text-emerald-400">Copied!</span>}
                                </div>
                                {l.subId && <p className="text-xs text-gray-600 mt-1">Sub-ID: {l.subId}</p>}
                            </div>
                            <div className="flex items-center gap-6 text-sm">
                                <div className="text-center"><p className="font-bold text-white">{l.totalClicks.toLocaleString()}</p><p className="text-[10px] text-gray-500">Clicks</p></div>
                                <div className="text-center"><p className="font-bold text-emerald-400">{l.conversions}</p><p className="text-[10px] text-gray-500">Conv</p></div>
                                <div className="text-center"><p className="font-bold text-amber-400">${l.revenue.toLocaleString()}</p><p className="text-[10px] text-gray-500">Revenue</p></div>
                            </div>
                            <button onClick={() => handleDelete(l.id)} className="btn-danger px-2.5 py-1.5"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
