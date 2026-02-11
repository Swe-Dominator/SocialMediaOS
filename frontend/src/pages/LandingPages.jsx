import { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Eye, EyeOff, Trash2, ExternalLink } from 'lucide-react';

const TEMPLATES = ['hero-cta', 'video-opt-in', 'split-feature', 'minimal-form', 'countdown'];

export default function LandingPages() {
    const [pages, setPages] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ title: '', slug: '', template: 'hero-cta', content: {}, isPublished: false });

    useEffect(() => { api.getPages().then(setPages).catch(console.error); }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        const page = await api.createPage(form);
        setPages([page, ...pages]);
        setShowForm(false);
        setForm({ title: '', slug: '', template: 'hero-cta', content: {}, isPublished: false });
    };

    const togglePublish = async (page) => {
        const updated = await api.updatePage(page.id, { isPublished: !page.isPublished });
        setPages(pages.map(p => p.id === updated.id ? updated : p));
    };

    const handleDelete = async (id) => {
        await api.deletePage(id);
        setPages(pages.filter(p => p.id !== id));
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Landing Pages</h1>
                    <p className="text-sm text-gray-400 mt-1">Build high-converting landing pages</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> New Page
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleCreate} className="card space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Title</label><input className="input" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">URL Slug</label><input className="input" required placeholder="my-page" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} /></div>
                        <div>
                            <label className="text-xs font-medium text-gray-400 mb-1.5 block">Template</label>
                            <select className="input" value={form.template} onChange={e => setForm({ ...form, template: e.target.value })}>
                                {TEMPLATES.map(t => <option key={t} value={t}>{t.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="btn-primary">Create Page</button>
                        <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pages.map(p => (
                    <div key={p.id} className="card-hover">
                        <div className="aspect-video bg-gradient-to-br from-brand-600/20 to-purple-600/20 rounded-xl mb-4 flex items-center justify-center">
                            <span className="text-xl">📄</span>
                        </div>
                        <h3 className="text-sm font-semibold text-white mb-1">{p.title}</h3>
                        <p className="text-xs text-gray-500 mb-3">/{p.slug} · {p.template}</p>
                        <div className="flex items-center gap-4 mb-4 text-xs text-gray-400">
                            <span>👁 {p.visits} visits</span>
                            <span>🎯 {p.conversions} conversions</span>
                            <span className="text-emerald-400">{p.visits > 0 ? ((p.conversions / p.visits) * 100).toFixed(1) : 0}% CVR</span>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => togglePublish(p)} className={`flex-1 text-xs ${p.isPublished ? 'btn-secondary' : 'btn-primary'} flex items-center justify-center gap-1`}>
                                {p.isPublished ? <><EyeOff className="w-3 h-3" /> Unpublish</> : <><Eye className="w-3 h-3" /> Publish</>}
                            </button>
                            <button onClick={() => handleDelete(p.id)} className="btn-danger px-3"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
