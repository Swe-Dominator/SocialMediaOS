import { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Search, Trash2, Mail, Phone, Building2 } from 'lucide-react';

const STATUS_BADGE = { NEW: 'badge-gray', CONTACTED: 'badge-yellow', QUALIFIED: 'badge-green', UNQUALIFIED: 'badge-red', CONVERTED: 'badge-blue', LOST: 'badge-red' };

export default function Contacts() {
    const [leads, setLeads] = useState([]);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', source: '', tags: '' });

    const loadLeads = () => {
        const params = {};
        if (search) params.search = search;
        if (statusFilter) params.status = statusFilter;
        api.getLeads(params).then(setLeads).catch(console.error);
    };
    useEffect(loadLeads, [search, statusFilter]);

    const handleCreate = async (e) => {
        e.preventDefault();
        const lead = await api.createLead({ ...form, tags: form.tags ? form.tags.split(',').map(t => t.trim()) : [] });
        setLeads([lead, ...leads]);
        setShowForm(false);
        setForm({ name: '', email: '', phone: '', company: '', source: '', tags: '' });
    };

    const handleDelete = async (id) => {
        await api.deleteLead(id);
        setLeads(leads.filter(l => l.id !== id));
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">CRM Contacts</h1>
                    <p className="text-sm text-gray-400 mt-1">{leads.length} leads in your pipeline</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Lead
                </button>
            </div>

            <div className="flex gap-3 flex-wrap">
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input className="input pl-10" placeholder="Search leads..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="flex gap-1.5">
                    {['', 'NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'].map(s => (
                        <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${statusFilter === s ? 'bg-brand-600 text-white' : 'bg-surface-700/50 text-gray-400 hover:text-white'}`}>
                            {s || 'All'}
                        </button>
                    ))}
                </div>
            </div>

            {showForm && (
                <form onSubmit={handleCreate} className="card space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Name</label><input className="input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Email</label><input className="input" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Phone</label><input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Company</label><input className="input" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Source</label><input className="input" placeholder="e.g. Landing Page, Instagram" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })} /></div>
                        <div><label className="text-xs font-medium text-gray-400 mb-1.5 block">Tags (comma-separated)</label><input className="input" placeholder="tag1, tag2" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} /></div>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="btn-primary">Add Lead</button>
                        <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            )}

            <div className="card p-0 overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-surface-700/50 text-gray-400 text-xs uppercase">
                            <th className="text-left px-4 py-3 font-medium">Contact</th>
                            <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Company</th>
                            <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Source</th>
                            <th className="text-left px-4 py-3 font-medium">Status</th>
                            <th className="text-left px-4 py-3 font-medium">Score</th>
                            <th className="text-right px-4 py-3 font-medium"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map(l => (
                            <tr key={l.id} className="table-row">
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-brand-600/30 rounded-lg flex items-center justify-center text-xs font-bold text-brand-400">{l.name?.charAt(0)}</div>
                                        <div>
                                            <p className="font-medium text-white">{l.name}</p>
                                            <p className="text-xs text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3" /> {l.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-gray-400 hidden md:table-cell"><div className="flex items-center gap-1">{l.company && <Building2 className="w-3 h-3" />}{l.company || '—'}</div></td>
                                <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{l.source || '—'}</td>
                                <td className="px-4 py-3"><span className={`${STATUS_BADGE[l.status]} text-[10px]`}>{l.status}</span></td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-1.5 bg-surface-700 rounded-full overflow-hidden"><div className="h-full bg-brand-500 rounded-full" style={{ width: `${l.score}%` }} /></div>
                                        <span className="text-xs text-gray-400">{l.score}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <button onClick={() => handleDelete(l.id)} className="text-gray-500 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
