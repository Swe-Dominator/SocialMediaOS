import { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Send, Trash2, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const PLATFORMS = ['FACEBOOK', 'INSTAGRAM', 'YOUTUBE', 'TIKTOK', 'LINKEDIN', 'TWITTER', 'PINTEREST', 'THREADS'];
const STATUS_ICON = { DRAFT: Clock, SCHEDULED: Clock, PUBLISHED: CheckCircle, FAILED: AlertCircle };
const STATUS_BADGE = { DRAFT: 'badge-gray', SCHEDULED: 'badge-blue', PUBLISHED: 'badge-green', FAILED: 'badge-red' };

export default function ContentCalendar() {
    const [posts, setPosts] = useState([]);
    const [filter, setFilter] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ content: '', platforms: ['INSTAGRAM'], status: 'DRAFT', scheduledAt: '' });

    useEffect(() => {
        api.getPosts(filter ? { status: filter } : {}).then(setPosts).catch(console.error);
    }, [filter]);

    const handleCreate = async (e) => {
        e.preventDefault();
        const post = await api.createPost({
            ...form,
            scheduledAt: form.scheduledAt ? new Date(form.scheduledAt).toISOString() : undefined,
        });
        setPosts([post, ...posts]);
        setShowForm(false);
        setForm({ content: '', platforms: ['INSTAGRAM'], status: 'DRAFT', scheduledAt: '' });
    };

    const handlePublish = async (id) => {
        const post = await api.publishPost(id);
        setPosts(posts.map(p => p.id === id ? post : p));
    };

    const handleDelete = async (id) => {
        await api.deletePost(id);
        setPosts(posts.filter(p => p.id !== id));
    };

    const togglePlatform = (platform) => {
        const has = form.platforms.includes(platform);
        setForm({ ...form, platforms: has ? form.platforms.filter(p => p !== platform) : [...form.platforms, platform] });
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Content Calendar</h1>
                    <p className="text-sm text-gray-400 mt-1">Schedule and manage your posts</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> New Post
                </button>
            </div>

            {/* Filters */}
            <div className="flex gap-2">
                {['', 'DRAFT', 'SCHEDULED', 'PUBLISHED'].map(s => (
                    <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === s ? 'bg-brand-600 text-white' : 'bg-surface-700/50 text-gray-400 hover:text-white'}`}>
                        {s || 'All'}
                    </button>
                ))}
            </div>

            {showForm && (
                <form onSubmit={handleCreate} className="card space-y-4">
                    <div>
                        <label className="text-xs font-medium text-gray-400 mb-1.5 block">Content</label>
                        <textarea className="input h-24 resize-none" placeholder="Write your post..." value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} required />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-400 mb-2 block">Platforms</label>
                        <div className="flex flex-wrap gap-2">
                            {PLATFORMS.map(p => (
                                <button key={p} type="button" onClick={() => togglePlatform(p)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${form.platforms.includes(p) ? 'bg-brand-600 text-white' : 'bg-surface-700/50 text-gray-400'}`}>
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-medium text-gray-400 mb-1.5 block">Schedule (optional)</label>
                            <input type="datetime-local" className="input" value={form.scheduledAt} onChange={e => setForm({ ...form, scheduledAt: e.target.value, status: e.target.value ? 'SCHEDULED' : 'DRAFT' })} />
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="btn-primary">Create Post</button>
                        <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            )}

            <div className="space-y-3">
                {posts.map(p => {
                    const StatusIcon = STATUS_ICON[p.status] || Clock;
                    return (
                        <div key={p.id} className="card-hover">
                            <div className="flex items-start gap-4">
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-gray-200 whitespace-pre-line">{p.content}</p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {p.platforms?.map(pl => <span key={pl} className="badge-purple text-[10px]">{pl}</span>)}
                                        <span className={`${STATUS_BADGE[p.status]} text-[10px] flex items-center gap-1`}>
                                            <StatusIcon className="w-3 h-3" /> {p.status}
                                        </span>
                                        {p.scheduledAt && <span className="badge-blue text-[10px]">📅 {new Date(p.scheduledAt).toLocaleDateString()}</span>}
                                    </div>
                                    {p.status === 'PUBLISHED' && (
                                        <div className="flex gap-4 mt-3 text-xs text-gray-500">
                                            <span>❤️ {p.likes}</span>
                                            <span>💬 {p.comments}</span>
                                            <span>🔄 {p.shares}</span>
                                            <span>👁 {p.reach?.toLocaleString()}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-1.5 shrink-0">
                                    {p.status !== 'PUBLISHED' && (
                                        <button onClick={() => handlePublish(p.id)} className="btn-primary px-3 py-1.5 text-xs flex items-center gap-1">
                                            <Send className="w-3 h-3" /> Publish
                                        </button>
                                    )}
                                    <button onClick={() => handleDelete(p.id)} className="btn-danger px-2.5 py-1.5"><Trash2 className="w-3.5 h-3.5" /></button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
