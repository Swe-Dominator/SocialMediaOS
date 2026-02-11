import { useState, useEffect } from 'react';
import api from '../api';
import { DollarSign, Trash2, ArrowRight } from 'lucide-react';

export default function Pipelines() {
    const [pipelines, setPipelines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { api.getPipelines().then(setPipelines).catch(console.error).finally(() => setLoading(false)); }, []);

    const moveDeal = async (dealId, newStageId) => {
        await api.updateDeal(dealId, { stageId: newStageId });
        api.getPipelines().then(setPipelines);
    };

    const deleteDeal = async (dealId) => {
        await api.deleteDeal(dealId);
        api.getPipelines().then(setPipelines);
    };

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500" /></div>;

    const pipeline = pipelines[0];
    if (!pipeline) return <div className="card text-center text-gray-400 py-12">No pipelines found</div>;

    return (
        <div className="space-y-6 animate-fadeIn">
            <div>
                <h1 className="text-2xl font-bold text-white">{pipeline.name}</h1>
                <p className="text-sm text-gray-400 mt-1">Drag deals through your sales pipeline</p>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4">
                {pipeline.stages.map((stage, si) => {
                    const totalValue = stage.deals.reduce((sum, d) => sum + d.value, 0);
                    return (
                        <div key={stage.id} className="min-w-[280px] flex-shrink-0">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
                                <h3 className="text-sm font-semibold text-white">{stage.name}</h3>
                                <span className="text-xs text-gray-500 ml-auto">{stage.deals.length}</span>
                            </div>
                            {totalValue > 0 && (
                                <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                                    <DollarSign className="w-3 h-3" /> {totalValue.toLocaleString()}
                                </div>
                            )}
                            <div className="space-y-2">
                                {stage.deals.map(deal => (
                                    <div key={deal.id} className="card-hover p-4">
                                        <div className="flex items-start justify-between mb-2">
                                            <p className="text-sm font-medium text-white">{deal.title}</p>
                                            <button onClick={() => deleteDeal(deal.id)} className="text-gray-600 hover:text-red-400"><Trash2 className="w-3 h-3" /></button>
                                        </div>
                                        <p className="text-xs text-gray-500">{deal.lead?.name} — {deal.lead?.email}</p>
                                        <div className="flex items-center justify-between mt-3">
                                            <span className="text-sm font-bold text-emerald-400">${deal.value.toLocaleString()}</span>
                                            <div className="flex gap-1">
                                                {si < pipeline.stages.length - 1 && (
                                                    <button onClick={() => moveDeal(deal.id, pipeline.stages[si + 1].id)} className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-0.5">
                                                        Move <ArrowRight className="w-3 h-3" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {stage.deals.length === 0 && <div className="text-center text-xs text-gray-600 py-8 border border-dashed border-surface-700/50 rounded-xl">No deals</div>}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
