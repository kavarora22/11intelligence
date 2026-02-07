import React from 'react';
import { GlowCard } from '../ui/GlowCard';
import { MetricCard } from '../ui/MetricCard';
import { CheckCircle } from 'lucide-react';

export const OverallMetrics: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <GlowCard riskLevel="LOW" className="p-6">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">OVERALL RISK SCORE</span>
                    <CheckCircle className="w-5 h-5 text-emerald" />
                </div>
                <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-emerald">12</span>
                    <span className="text-gray-400 text-lg mb-1">/100</span>
                </div>
                <p className="text-emerald text-xs mt-2 font-semibold">Low</p>
            </GlowCard>

            <GlowCard riskLevel="LOW" className="p-6">
                <MetricCard
                    label="CARBON FOOTPRINT"
                    value="2.4"
                    trend="down"
                    trendValue="tCO2e -8.2%"
                    riskLevel="LOW"
                />
            </GlowCard>

            <GlowCard riskLevel="LOW" className="p-6">
                <MetricCard
                    label="GOVERNANCE RATING"
                    value="AAA"
                    trend="stable"
                    trendValue="+0.5%"
                    riskLevel="VERIFIED"
                />
            </GlowCard>

            <GlowCard riskLevel="LOW" className="p-6">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">AUDIT CONFIDENCE</span>
                    <div className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 text-emerald" />
                        <span className="text-emerald text-xs font-semibold">Verified Blockchain Audit</span>
                    </div>
                </div>
                <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-emerald">99.8%</span>
                </div>
                <p className="text-gray-400 text-xs mt-2">Last audit: Sep 2023</p>
            </GlowCard>
        </div>
    );
};
