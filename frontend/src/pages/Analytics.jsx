import { useState, useEffect } from 'react';
import api from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#ec4899', '#f59e0b', '#10b981'];

export default function Analytics() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => { api.getAnalyticsSummary().then(setSummary).catch(console.error).finally(() => setLoading(false)); }, []);

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500" /></div>;

    const eventData = (summary?.eventsByType || []).map(e => ({ name: e.eventType.replace(/_/g, ' '), count: e._count }));

    return (
        <div className="space-y-6 animate-fadeIn">
            <div>
                <h1 className="text-2xl font-bold text-white">Analytics</h1>
                <p className="text-sm text-gray-400 mt-1">Performance metrics across all channels</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="stat-card"><div className="stat-value text-2xl">{summary?.posts?.total || 0}</div><div className="stat-label">Total Posts</div></div>
                <div className="stat-card"><div className="stat-value text-2xl">{summary?.posts?.published || 0}</div><div className="stat-label">Published</div></div>
                <div className="stat-card"><div className="stat-value text-2xl">{summary?.leads?.total || 0}</div><div className="stat-label">Leads</div></div>
                <div className="stat-card"><div className="stat-value text-2xl">${(summary?.deals?.totalValue || 0).toLocaleString()}</div><div className="stat-label">Pipeline Value</div></div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="text-sm font-semibold text-white mb-4">Events (Last 30 Days)</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={eventData}>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 11 }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 11 }} />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                            <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="card">
                    <h3 className="text-sm font-semibold text-white mb-4">Event Distribution</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={eventData} cx="50%" cy="50%" outerRadius={90} dataKey="count" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                                {eventData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="card">
                <h3 className="text-sm font-semibold text-white mb-4">Affiliate Performance</h3>
                <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-surface-700/30 rounded-xl text-center"><p className="text-2xl font-bold text-white">{summary?.affiliate?.totalLinks || 0}</p><p className="text-xs text-gray-500 mt-1">Active Links</p></div>
                    <div className="p-4 bg-surface-700/30 rounded-xl text-center"><p className="text-2xl font-bold text-pink-400">{(summary?.affiliate?.totalClicks || 0).toLocaleString()}</p><p className="text-xs text-gray-500 mt-1">Total Clicks</p></div>
                    <div className="p-4 bg-surface-700/30 rounded-xl text-center"><p className="text-2xl font-bold text-emerald-400">${(summary?.affiliate?.totalRevenue || 0).toLocaleString()}</p><p className="text-xs text-gray-500 mt-1">Revenue</p></div>
                </div>
            </div>
        </div>
    );
}
