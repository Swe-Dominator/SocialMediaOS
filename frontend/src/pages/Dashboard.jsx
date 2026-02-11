import { useState, useEffect } from 'react';
import api from '../api';
import { BarChart3, Users, FileText, Link2, TrendingUp, DollarSign, Eye, MousePointerClick, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const mockEngagement = [
    { day: 'Mon', likes: 420, comments: 65, shares: 28 },
    { day: 'Tue', likes: 380, comments: 52, shares: 35 },
    { day: 'Wed', likes: 510, comments: 78, shares: 42 },
    { day: 'Thu', likes: 460, comments: 61, shares: 38 },
    { day: 'Fri', likes: 590, comments: 92, shares: 56 },
    { day: 'Sat', likes: 670, comments: 105, shares: 71 },
    { day: 'Sun', likes: 540, comments: 84, shares: 48 },
];

const mockTraffic = [
    { month: 'Sep', visitors: 2400 }, { month: 'Oct', visitors: 3200 },
    { month: 'Nov', visitors: 4100 }, { month: 'Dec', visitors: 3800 },
    { month: 'Jan', visitors: 5200 }, { month: 'Feb', visitors: 6100 },
];

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.dashboard().then(setData).catch(console.error).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500" /></div>;

    const o = data?.overview || {};

    const stats = [
        { label: 'Social Accounts', value: o.socialAccounts || 0, icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10', change: '+2' },
        { label: 'Total Posts', value: o.totalPosts || 0, icon: FileText, color: 'text-purple-400', bg: 'bg-purple-500/10', change: '+12' },
        { label: 'Total Leads', value: o.totalLeads || 0, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10', change: '+8' },
        { label: 'Pipeline Value', value: `$${(o.pipelineValue || 0).toLocaleString()}`, icon: DollarSign, color: 'text-amber-400', bg: 'bg-amber-500/10', change: '+15%' },
        { label: 'Affiliate Clicks', value: o.affiliateClicks || 0, icon: MousePointerClick, color: 'text-pink-400', bg: 'bg-pink-500/10', change: '+340' },
        { label: 'Affiliate Revenue', value: `$${(o.affiliateRevenue || 0).toLocaleString()}`, icon: DollarSign, color: 'text-cyan-400', bg: 'bg-cyan-500/10', change: '+22%' },
        { label: 'Landing Pages', value: o.landingPages || 0, icon: Eye, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
        { label: 'Bridge Pages', value: o.bridgePages || 0, icon: Link2, color: 'text-rose-400', bg: 'bg-rose-500/10' },
    ];

    return (
        <div className="space-y-6 animate-fadeIn">
            <div>
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-sm text-gray-400 mt-1">Your social media operating system at a glance</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <div key={i} className="stat-card">
                        <div className="flex items-center justify-between">
                            <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center`}>
                                <s.icon className={`w-4 h-4 ${s.color}`} />
                            </div>
                            {s.change && (
                                <span className="text-xs text-emerald-400 flex items-center gap-0.5">
                                    <ArrowUpRight className="w-3 h-3" /> {s.change}
                                </span>
                            )}
                        </div>
                        <div className="stat-value text-2xl">{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="text-sm font-semibold text-white mb-4">Weekly Engagement</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={mockEngagement}>
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                            <Bar dataKey="likes" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="comments" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="shares" fill="#a855f7" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 className="text-sm font-semibold text-white mb-4">Traffic Trend</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <AreaChart data={mockTraffic}>
                            <defs>
                                <linearGradient id="trafficGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                            <Area type="monotone" dataKey="visitors" stroke="#6366f1" fill="url(#trafficGrad)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="text-sm font-semibold text-white mb-4">Recent Posts</h3>
                    <div className="space-y-3">
                        {(data?.recentPosts || []).map(p => (
                            <div key={p.id} className="flex items-start gap-3 p-3 rounded-xl bg-surface-700/20">
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-gray-200 truncate">{p.content}</p>
                                    <div className="flex gap-2 mt-1.5">
                                        {p.platforms?.map(pl => <span key={pl} className="badge-purple text-[10px]">{pl}</span>)}
                                        <span className={`badge text-[10px] ${p.status === 'PUBLISHED' ? 'badge-green' : p.status === 'SCHEDULED' ? 'badge-blue' : 'badge-gray'}`}>{p.status}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-sm font-semibold text-white mb-4">Recent Leads</h3>
                    <div className="space-y-3">
                        {(data?.recentLeads || []).map(l => (
                            <div key={l.id} className="flex items-center gap-3 p-3 rounded-xl bg-surface-700/20">
                                <div className="w-8 h-8 bg-brand-600/30 rounded-lg flex items-center justify-center text-xs font-bold text-brand-400">
                                    {l.name?.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-200">{l.name}</p>
                                    <p className="text-xs text-gray-500">{l.email}</p>
                                </div>
                                <div className="text-right">
                                    <span className={`badge text-[10px] ${l.status === 'QUALIFIED' ? 'badge-green' : l.status === 'CONVERTED' ? 'badge-blue' : l.status === 'CONTACTED' ? 'badge-yellow' : 'badge-gray'}`}>{l.status}</span>
                                    <p className="text-xs text-gray-500 mt-1">Score: {l.score}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
