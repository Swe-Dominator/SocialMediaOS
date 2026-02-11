import { useState, useEffect } from 'react';
import api from '../api';
import { Shield, ShieldAlert, ShieldCheck, Trash2, Scan, Plus } from 'lucide-react';

export default function Compliance() {
    const [rules, setRules] = useState([]);
    const [scanContent, setScanContent] = useState('');
    const [scanResult, setScanResult] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [showRuleForm, setShowRuleForm] = useState(false);
    const [ruleForm, setRuleForm] = useState({ platform: 'FACEBOOK', ruleType: 'banned_word', pattern: '', replacement: '', severity: 'warning' });

    useEffect(() => { api.getRules().then(setRules).catch(console.error); }, []);

    const handleScan = async () => {
        setScanning(true);
        const result = await api.scanContent({ content: scanContent }).catch(() => null);
        setScanResult(result);
        setScanning(false);
    };

    const handleCreateRule = async (e) => {
        e.preventDefault();
        const rule = await api.createRule(ruleForm);
        setRules([rule, ...rules]);
        setShowRuleForm(false);
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div>
                <h1 className="text-2xl font-bold text-white">Compliance Sentinel</h1>
                <p className="text-sm text-gray-400 mt-1">Scan content for banned words and missing disclosures</p>
            </div>
            <div className="card">
                <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><Scan className="w-4 h-4 text-brand-400" /> Content Scanner</h3>
                <textarea className="input h-28 resize-none mb-3" placeholder="Paste your post content here..." value={scanContent} onChange={e => setScanContent(e.target.value)} />
                <button onClick={handleScan} disabled={!scanContent || scanning} className="btn-primary flex items-center gap-2">
                    <Shield className="w-4 h-4" /> {scanning ? 'Scanning...' : 'Scan Content'}
                </button>
                {scanResult && (
                    <div className="mt-4 p-4 rounded-xl bg-surface-700/30">
                        <div className="flex items-center gap-2 mb-3">
                            {scanResult.clean ? <><ShieldCheck className="w-5 h-5 text-emerald-400" /><span className="text-sm font-medium text-emerald-400">Content is clean!</span></> : <><ShieldAlert className="w-5 h-5 text-amber-400" /><span className="text-sm font-medium text-amber-400">{scanResult.issues.length} issue(s) found</span></>}
                        </div>
                        {scanResult.issues?.map((issue, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 mb-2 rounded-lg bg-surface-800/50">
                                <span className={`badge text-[10px] ${issue.severity === 'error' ? 'badge-red' : 'badge-yellow'}`}>{issue.severity}</span>
                                <div>
                                    <p className="text-sm text-gray-300">{issue.type}: <span className="text-white font-medium">{issue.word || issue.pattern || 'Missing disclosure'}</span></p>
                                    <p className="text-xs text-gray-500 mt-1">{issue.suggestion}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Custom Rules</h3>
                <button onClick={() => setShowRuleForm(!showRuleForm)} className="btn-secondary text-xs flex items-center gap-1"><Plus className="w-3 h-3" /> Add Rule</button>
            </div>

            {showRuleForm && (
                <form onSubmit={handleCreateRule} className="card space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <select className="input" value={ruleForm.platform} onChange={e => setRuleForm({ ...ruleForm, platform: e.target.value })}>
                            {['FACEBOOK', 'INSTAGRAM', 'TIKTOK', 'TWITTER', 'LINKEDIN', 'YOUTUBE'].map(p => <option key={p}>{p}</option>)}
                        </select>
                        <input className="input" placeholder="Pattern" required value={ruleForm.pattern} onChange={e => setRuleForm({ ...ruleForm, pattern: e.target.value })} />
                    </div>
                    <button type="submit" className="btn-primary">Save Rule</button>
                </form>
            )}

            <div className="space-y-2">
                {rules.map(r => (
                    <div key={r.id} className="card-hover flex items-center gap-4 py-3">
                        <span className="badge-purple text-[10px]">{r.platform}</span>
                        <span className={`badge text-[10px] ${r.severity === 'error' ? 'badge-red' : 'badge-yellow'}`}>{r.severity}</span>
                        <span className="text-sm text-gray-300 flex-1">{r.pattern}</span>
                        <button onClick={() => { api.deleteRule(r.id); setRules(rules.filter(x => x.id !== r.id)); }} className="text-gray-600 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                ))}
            </div>
        </div>
    );
}
