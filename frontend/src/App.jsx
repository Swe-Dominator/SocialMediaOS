import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SocialAccounts from './pages/SocialAccounts';
import ContentCalendar from './pages/ContentCalendar';
import Contacts from './pages/Contacts';
import Pipelines from './pages/Pipelines';
import LandingPages from './pages/LandingPages';
import AffiliateLinks from './pages/AffiliateLinks';
import BridgePages from './pages/BridgePages';
import Compliance from './pages/Compliance';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return <div className="flex items-center justify-center h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div></div>;
    if (!user) return <Navigate to="/login" />;
    return children;
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                <Route index element={<Dashboard />} />
                <Route path="social-accounts" element={<SocialAccounts />} />
                <Route path="content" element={<ContentCalendar />} />
                <Route path="contacts" element={<Contacts />} />
                <Route path="pipelines" element={<Pipelines />} />
                <Route path="landing-pages" element={<LandingPages />} />
                <Route path="affiliate-links" element={<AffiliateLinks />} />
                <Route path="bridge-pages" element={<BridgePages />} />
                <Route path="compliance" element={<Compliance />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="settings" element={<Settings />} />
            </Route>
        </Routes>
    );
}
