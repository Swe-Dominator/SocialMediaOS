import { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Trash2, Eye, ExternalLink } from 'lucide-react';

export default function BridgePages() {
    const [pages, setPages] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ title: '', affiliateUrl: '', headline: '', subheadline: '', benefits: '', ctaText: 'Get Access Now', theme: 'modern' });

    useEffect(() => { api.getBridgePages().then(setPages).catch(console.error); }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        const page = await api.createBridgePage({ ...form, benefits: form.benefits.split('\n').filter(b => b.trim()) });
        setPages([page, ...pages]);
        setShowForm(false);
        setForm({ title: '', affiliateUrl: '', headline: '', subheadline: '', benefits: '', ctaText: 'Get Access Now', theme: 'modern' });
    };

    const handleDelete = async (id) => {
        await api.deleteBridgePage(id);
        setPages(pages.filter(p => p.id !== id));
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Bridge Pages</h1>
                    <p className="text-sm text-gray-400 mt-1">Warm-up pages for affiliate offers</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> New Bridge Page
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleCreate} className="card space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Title</label><input className="input" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Affiliate URL</label><input className="input" type="url" required value={form.affiliateUrl} onChange={e => setForm({ ...form, affiliateUrl: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Headline</label><input className="input" required value={form.headline} onChange={e => setForm({ ...form, headline: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Subheadline</label><input className="input" value={form.subheadline} onChange={e => setForm({ ...form, subheadline: e.target.value })} /></div>
                    </div>
                    <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Benefits (one per line)</label><textarea className="input h-20 resize-none" value={form.benefits} onChange={e => setForm({ ...form, benefits: e.target.value })} placeholder="Benefit 1&#10;Benefit 2&#10;Benefit 3" /></div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">CTA Text</label><input className="input" value={form.ctaText} onChange={e => setForm({ ...form, ctaText: e.target.value })} /></div>
                        <div>
                            <label className="text-xs font-medium text-gray-400 mb-1.5 block">Theme</label>
                            <select className="input" value={form.theme} onChange={e => setForm({ ...form, theme: e.target.value })}>
                                <option value="modern">Modern</option><option value="minimal">Minimal</option><option value="bold">Bold</option><option value="classic">Classic</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="btn-primary">Create Page</button>
                        <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            )}

            <div className="grid md:grid-cols-2 gap-4">
                {pages.map(p => (
                    <div key={p.id} className="card-hover">
                        <div className="bg-gradient-to-br from-brand-600/10 to-purple-600/10 rounded-xl p-5 mb-4">
                            <h3 className="text-lg font-bold text-white mb-1">{p.headline}</h3>
                            {p.subheadline && <p className="text-sm text-gray-400">{p.subheadline}</p>}
                            <ul className="mt-3 space-y-1.5">
                                {p.benefits?.map((b, i) => <li key={i} className="text-xs text-gray-300 flex items-center gap-2">✅ {b}</li>)}
                            </ul>
                            <div className="mt-4">
                                <span className="bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg">{p.ctaText}</span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-white">{p.title}</p>
                                <p className="text-xs text-gray-500">/{p.slug} · {p.theme}</p>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-gray-400">
                                <span>👁 {p.visits}</span>
                                <span>🖱 {p.clickThrough} clicks</span>
                                <span className="text-emerald-400">{p.visits > 0 ? ((p.clickThrough / p.visits) * 100).toFixed(1) : 0}% CTR</span>
                            </div>
                            <button onClick={() => handleDelete(p.id)} className="btn-danger px-2.5 py-1.5"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
