import React from 'react';
import { useESGData } from '../hooks/useESGData';
import { PortfolioRiskCard } from '../components/dashboard/PortfolioRiskCard';
import { AlertsCard } from '../components/dashboard/AlertsCard';
import { SustainabilityHeatmap } from '../components/dashboard/SustainabilityHeatmap';
import { EntityWatchlist } from '../components/dashboard/EntityWatchlist';
import { GlowCard } from '../components/ui/GlowCard';
import { MetricCard } from '../components/ui/MetricCard';
import { useSearch } from '../context/SearchContext';
import { Activity, ShieldCheck, Thermometer } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const { activeTicker } = useSearch(); // Use global search state
    const { data, verifiedData, loading, error } = useESGData(activeTicker);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full min-h-[500px]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-emerald border-t-transparent rounded-full animate-spin" />
                    <p className="text-emerald animate-pulse font-mono tracking-wider">
                        CONNECTING TO SATELLITE FEED...
                    </p>
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="p-8 text-center">
                <h2 className="text-crimson text-xl font-bold">CONNECTION FAILED</h2>
                <p className="text-gray-400 mt-2">{error || 'No data available'}</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <PortfolioRiskCard />

                <GlowCard riskLevel="HIGH" className="flex items-center justify-center">
                    <MetricCard
                        label="Active High-Risk Alerts"
                        value={data.complianceUpdates.filter(u => !u.verified).length + 3} // Mock logic for alert count
                        riskLevel="HIGH"
                        icon={<Activity className="text-crimson w-5 h-5" />}
                        trend="up"
                        trendValue="+2 this week"
                    />
                </GlowCard>

                <GlowCard riskLevel="LOW" className="flex items-center justify-center">
                    <MetricCard
                        label="Monitored Entities"
                        value={data.entities.length}
                        riskLevel="LOW"
                        icon={<ShieldCheck className="text-emerald w-5 h-5" />}
                        trend="stable"
                        trendValue="100% Coverage"
                    />
                </GlowCard>

                <GlowCard riskLevel="MEDIUM" className="flex items-center justify-center">
                    <MetricCard
                        label="Sustainability Score"
                        value={data.sustainabilityScore}
                        riskLevel="MEDIUM"
                        icon={<Thermometer className="text-neon-yellow w-5 h-5" />}
                        trend="down"
                        trendValue="-2.3 pts"
                    />
                </GlowCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <SustainabilityHeatmap
                        categories={data.categories}
                        verifiedData={verifiedData} // Pass verified data
                        title={`Sustainability Risk Heatmap - ${data.companyName}`}
                    />
                </div>
                <div>
                    <AlertsCard />
                    <div className="mt-6">
                        <EntityWatchlist entities={data.entities} />
                    </div>
                </div>
            </div>
        </div>
    );
};
