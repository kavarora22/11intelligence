import React from 'react';
import { GlowCard } from '../ui/GlowCard';
import { CircularGauge } from '../ui/CircularGauge';
import { TrendingUp } from 'lucide-react';

export const PortfolioRiskCard: React.FC = () => {
    return (
        <GlowCard riskLevel="HIGH" className="p-6">
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-white font-semibold">Portfolio Risk</h3>
                    <TrendingUp className="w-5 h-5 text-crimson" />
                </div>

                <div className="flex flex-col items-center">
                    <CircularGauge
                        value={88.4}
                        maxValue={100}
                        riskLevel="HIGH"
                        size={140}
                    />

                    <div className="mt-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                            <span className="text-crimson font-semibold text-sm">/100</span>
                        </div>
                        <div className="mt-2 px-3 py-1 bg-crimson/20 border border-crimson rounded-full inline-block">
                            <span className="text-crimson text-xs font-semibold">HIGH RISK</span>
                        </div>
                        <p className="text-gray-400 text-xs mt-2">+12.3% from last audit</p>
                    </div>
                </div>
            </div>
        </GlowCard>
    );
};
