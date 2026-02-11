import { useAuth } from '../context/AuthContext';
import { User, Shield, Bell, Palette } from 'lucide-react';

export default function Settings() {
    const { user } = useAuth();

    return (
        <div className="space-y-6 animate-fadeIn max-w-2xl">
            <div>
                <h1 className="text-2xl font-bold text-white">Settings</h1>
                <p className="text-sm text-gray-400 mt-1">Manage your account and preferences</p>
            </div>

            <div className="card">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><User className="w-4 h-4 text-brand-400" /> Profile</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-2xl font-bold text-white">{user?.name?.charAt(0)}</div>
                        <div>
                            <p className="text-lg font-semibold text-white">{user?.name}</p>
                            <p className="text-sm text-gray-400">{user?.email}</p>
                            <span className="badge-purple text-[10px] mt-1">{user?.role}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><Shield className="w-4 h-4 text-brand-400" /> Security</h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-700/30">
                        <div><p className="text-sm text-white">Two-Factor Authentication</p><p className="text-xs text-gray-500">Add extra security to your account</p></div>
                        <button className="btn-secondary text-xs">Enable</button>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-700/30">
                        <div><p className="text-sm text-white">Change Password</p><p className="text-xs text-gray-500">Update your login credentials</p></div>
                        <button className="btn-secondary text-xs">Update</button>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><Bell className="w-4 h-4 text-brand-400" /> Notifications</h3>
                <div className="space-y-3">
                    {['Email notifications', 'Push notifications', 'Lead alerts', 'Post published alerts'].map(n => (
                        <div key={n} className="flex items-center justify-between p-3 rounded-xl bg-surface-700/30">
                            <span className="text-sm text-white">{n}</span>
                            <div className="w-10 h-5 bg-brand-600 rounded-full relative cursor-pointer"><div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" /></div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="card">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><Palette className="w-4 h-4 text-brand-400" /> Appearance</h3>
                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-700/30">
                    <div><p className="text-sm text-white">Dark Mode</p><p className="text-xs text-gray-500">Currently active</p></div>
                    <div className="w-10 h-5 bg-brand-600 rounded-full relative"><div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" /></div>
                </div>
            </div>
        </div>
    );
}
