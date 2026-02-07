import React from 'react';
import { OverallMetrics } from '../components/lowrisk/OverallMetrics';
import { SustainabilityHeatmap } from '../components/dashboard/SustainabilityHeatmap';
import { ComplianceUpdates } from '../components/lowrisk/ComplianceUpdates';
import { mockLowRiskCategories, mockComplianceUpdates } from '../utils/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

export const LowRiskView: React.FC = () => {
    const historicalData = [
        { month: 'Jan', risk: 28 },
        { month: 'Feb', risk: 25 },
        { month: 'Mar', risk: 22 },
        { month: 'Apr', risk: 20 },
        { month: 'May', risk: 18 },
        { month: 'Jun', risk: 16 },
        { month: 'Jul', risk: 15 },
        { month: 'Aug', risk: 14 },
        { month: 'Sep', risk: 13 },
        { month: 'Oct', risk: 12 },
        { month: 'Nov', risk: 12 },
        { month: 'Dec', risk: 12 },
    ];

    return (
        <div className="space-y-6">
            {/* System Optimal Banner */}
            <div className="bg-emerald/20 border-2 border-emerald rounded-lg p-6 glow-emerald">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-emerald flex items-center justify-center">
                        <span className="text-white font-bold text-2xl">✓</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                            <h2 className="text-white font-bold text-xl">SYSTEM OPTIMAL</h2>
                            <span className="px-3 py-1 bg-emerald rounded-full text-white text-xs font-semibold">
                                ALL SYSTEMS GREEN
                            </span>
                        </div>
                        <p className="text-gray-300 text-sm">
                            ESG risk profile is within acceptable parameters. All compliance metrics verified and up-to-date.
                        </p>
                    </div>
                </div>
            </div>

            {/* Overall Metrics */}
            <OverallMetrics />

            {/* Sustainability Risk Heatmap */}
            <SustainabilityHeatmap
                categories={mockLowRiskCategories}
                title="Sustainability Risk Heatmap"
            />

            {/* Historical Performance & Compliance Updates */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Historical Risk Performance */}
                <div className="space-y-4">
                    <h3 className="text-white font-semibold">Historical Risk Performance</h3>
                    <div className="bg-obsidian-300 rounded-lg border border-emerald/20 p-6">
                        <div className="mb-4">
                            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                                Last 12 Months
                            </p>
                        </div>
                        <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={historicalData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                                <XAxis
                                    dataKey="month"
                                    stroke="#666"
                                    style={{ fontSize: '12px' }}
                                />
                                <YAxis
                                    stroke="#666"
                                    style={{ fontSize: '12px' }}
                                />
                                <Bar
                                    dataKey="risk"
                                    fill="#00FF9F"
                                    radius={[4, 4, 0, 0]}
                                    style={{
                                        filter: 'drop-shadow(0 0 8px #00FF9F)',
                                    }}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Compliance Updates */}
                <ComplianceUpdates updates={mockComplianceUpdates} />
            </div>
        </div>
    );
};
