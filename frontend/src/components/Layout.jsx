import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard, Users, CalendarDays, Contact, GitBranch,
    FileText, Link2, SquareStack, Shield, BarChart3, Settings, LogOut,
    Zap, Menu, X
} from 'lucide-react';
import { useState } from 'react';

const nav = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/social-accounts', icon: Users, label: 'Social Accounts' },
    { to: '/content', icon: CalendarDays, label: 'Content' },
    { to: '/contacts', icon: Contact, label: 'CRM Contacts' },
    { to: '/pipelines', icon: GitBranch, label: 'Pipelines' },
    { to: '/landing-pages', icon: FileText, label: 'Landing Pages' },
    { to: '/affiliate-links', icon: Link2, label: 'Affiliate Links' },
    { to: '/bridge-pages', icon: SquareStack, label: 'Bridge Pages' },
    { to: '/compliance', icon: Shield, label: 'Compliance' },
    { to: '/analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => { logout(); navigate('/login'); };

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Mobile overlay */}
            {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

            {/* Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-surface-800/90 backdrop-blur-xl border-r border-surface-700/50 flex flex-col transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-5 border-b border-surface-700/50">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-base font-bold text-white">SocialMediaOS</h1>
                            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Operating System</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                    {nav.map(({ to, icon: Icon, label }) => (
                        <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
                            <Icon className="w-4 h-4" />
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-surface-700/50">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-xs font-bold">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.role}</p>
                        </div>
                    </div>
                    <button onClick={handleLogout} className="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10">
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                </div>
            </aside>

            {/* Main */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-14 bg-surface-800/60 backdrop-blur-xl border-b border-surface-700/50 flex items-center px-4 lg:px-6 shrink-0">
                    <button onClick={() => setSidebarOpen(true)} className="lg:hidden mr-3 p-1.5 rounded-lg hover:bg-surface-700/50">
                        <Menu className="w-5 h-5" />
                    </button>
                    <div className="flex-1" />
                    <span className="text-xs text-gray-500">v1.0.0</span>
                </header>
                <main className="flex-1 overflow-y-auto p-4 lg:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
