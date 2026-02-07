import { useState } from 'react';
import { GlowCard } from '../ui/GlowCard';
import type { ESGCategory } from '../../utils/mockData';
import type { ClimateTraceReport } from '../../services/ClimateTraceService';
import { getRiskTextClass } from '../../utils/riskColors';
import { Satellite, FileText } from 'lucide-react';

interface SustainabilityHeatmapProps {
    categories: ESGCategory[];
    verifiedData?: ClimateTraceReport | null; // Optional verified data
    title?: string;
}

// Hardcoded Amazon Heatmap Data (Real-ish locations of major data centers/fulfillment hubs)
// Removed as per user request to keep original UI grid only

export const SustainabilityHeatmap: React.FC<SustainabilityHeatmapProps> = ({
    categories,
    verifiedData,
    title = 'Sustainability Risk Heatmap'
}) => {
    const [mode, setMode] = useState<'REPORTED' | 'SATELLITE'>('REPORTED');

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-white uppercase tracking-wider">{title}</h2>
                    <div className="bg-obsidian-300 p-1 rounded-lg flex items-center border border-emerald/20">
                        <button
                            onClick={() => setMode('REPORTED')}
                            className={`px-3 py-1 rounded text-xs font-bold transition-all flex items-center gap-2 ${mode === 'REPORTED' ? 'bg-emerald text-black shadow-[0_0_10px_rgba(0,255,159,0.3)]' : 'text-gray-400 hover:text-white'}`}
                        >
                            <FileText className="w-3 h-3" /> REPORTED
                        </button>
                        {verifiedData && verifiedData.totalEmissions > 0 ? (
                            <button
                                onClick={() => setMode('SATELLITE')}
                                className={`px-3 py-1 rounded text-xs font-bold transition-all flex items-center gap-2 ${mode === 'SATELLITE' ? 'bg-crimson text-white shadow-[0_0_10px_rgba(255,0,60,0.3)]' : 'text-gray-400 hover:text-white'}`}
                            >
                                <Satellite className="w-3 h-3" /> SATELLITE
                            </button>
                        ) : (
                            <div className="px-3 py-1 bg-obsidian-400 text-gray-500 rounded text-xs font-bold flex items-center gap-2 cursor-not-allowed opacity-50" title="Satellite tasking required">
                                <Satellite className="w-3 h-3" /> TASKING PENDING...
                            </div>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-4 text-xs">
                    <span className="text-gray-400">Filter by sector:</span>
                    <select className="bg-obsidian-300 border border-emerald/30 rounded px-3 py-1 text-white focus:outline-none focus:border-emerald">
                        <option>Energy & Utilities</option>
                        <option>All Sectors</option>
                    </select>
                </div>
            </div>


            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {categories.map((category) => {
                    const isEnvironmental = category.id.startsWith('e-');
                    const textClass = getRiskTextClass(category.riskLevel);

                    // Logic for Satellite Mode
                    let displayValue = `${category.riskPercentage}%`;
                    let highlightSatellite = false;

                    if (mode === 'SATELLITE' && isEnvironmental && verifiedData) {
                        // Find matching "Carbon" or "Emissions" category to overlay Total Emissions
                        if (category.name.includes('Carbon') || category.name.includes('Emissions')) {
                            // Show the REAL number from Climate Trace
                            const emissionsMMT = (verifiedData.totalEmissions / 1000000).toFixed(1);
                            displayValue = `${emissionsMMT} MMT`;
                            highlightSatellite = true;
                        }
                    }

                    return (
                        <GlowCard
                            key={category.id}
                            riskLevel={highlightSatellite ? 'EXTREME' : category.riskLevel}
                            className={`p-4 transition-all duration-500 ${highlightSatellite ? 'ring-2 ring-crimson scale-105 z-10' : ''}`}
                        >
                            <div className="space-y-3">
                                <div className="flex items-start justify-between">
                                    <span className="text-xs text-gray-400 uppercase tracking-wide">
                                        {category.id.split('-')[0] === 'e' ? 'Environmental' :
                                            category.id.split('-')[0] === 's' ? 'Social' : 'Governance'}
                                    </span>
                                    {category.trend === 'up' && <span className="text-crimson text-xs">▲</span>}
                                    {category.trend === 'down' && <span className="text-emerald text-xs">▼</span>}
                                </div>

                                <h3 className="text-white font-semibold text-sm leading-tight">
                                    {category.name}
                                </h3>

                                <div className="flex items-end justify-between">
                                    <span className={`text-3xl font-bold ${highlightSatellite ? 'text-crimson drop-shadow-[0_0_8px_rgba(220,20,60,0.8)]' : textClass}`}>
                                        {displayValue}
                                    </span>
                                    {highlightSatellite && (
                                        <span className="text-[10px] text-crimson font-mono mb-1 animate-pulse">
                                            SAT-VERIFIED
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-end gap-1 h-8">
                                    {category.miniChartData.map((value, index) => {
                                        const height = (value / Math.max(...category.miniChartData)) * 100;
                                        return (
                                            <div
                                                key={index}
                                                className="flex-1 bg-gradient-to-t from-current to-transparent opacity-50"
                                                style={{
                                                    height: `${height}%`,
                                                    color: highlightSatellite
                                                        ? '#DC143C'
                                                        : category.riskLevel === 'HIGH' || category.riskLevel === 'EXTREME'
                                                            ? '#FF0033'
                                                            : category.riskLevel === 'MEDIUM'
                                                                ? '#FFD60A'
                                                                : '#00FF9F'
                                                }}
                                            />
                                        );
                                    })}
                                </div>

                                <div className="text-xs text-gray-400">
                                    {highlightSatellite ? `Vs Reported: +${((verifiedData!.totalEmissions / 1000000) - 68.25).toFixed(1)} MMT` : category.trendValue}
                                </div>
                            </div>
                        </GlowCard>
                    );
                })}
            </div>
        </div>
    );
};
