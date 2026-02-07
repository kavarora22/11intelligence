import React from 'react';
import { DocumentViewer } from '../components/discrepancy/DocumentViewer';
import { CarbonTrendChart } from '../components/discrepancy/CarbonTrendChart';
import { AuditTrail } from '../components/discrepancy/AuditTrail';
import { mockCarbonTrendData, mockAuditTrail } from '../utils/mockData';

export const DiscrepancyView: React.FC = () => {
    return (
        <div className="space-y-6">
            {/* Greenwashing Alert Banner */}
            <div className="bg-crimson/20 border-2 border-crimson rounded-lg p-6 glow-crimson">
                <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-crimson flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-2xl">⚠</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-white font-bold text-xl">HIGH RISK: GREENWASHING DETECTED</h2>
                            <span className="px-3 py-1 bg-crimson rounded-full text-white text-xs font-semibold">
                                CRITICAL SEVERITY
                            </span>
                        </div>
                        <h3 className="text-crimson font-semibold text-lg mb-3">Corporate Greenwashing Analysis</h3>
                        <p className="text-gray-300 text-sm mb-4">
                            Critical conflict detected between qualitative filing claims and historical Scope 1 emissions data.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-obsidian-400 rounded-lg p-4 border border-emerald/20">
                                <h4 className="text-emerald font-semibold text-sm mb-2">📄 THE CLAIM</h4>
                                <div className="bg-emerald/10 rounded p-3">
                                    <p className="text-white text-sm italic">
                                        "Our organization has consistently prioritized long-term ecological sustainability. In alignment with our 'Vision 2030' Framework, we have implemented rigorous efficiency protocols across all manufacturing hubs."
                                    </p>
                                    <p className="text-white text-sm italic mt-2">
                                        "Despite global supply chain challenges, our commitment to environmental stewardship remains unwavering. <span className="bg-crimson/30 text-crimson px-1 rounded">We are on track for net-zero carbon emissions by 2030, having already achieved substantial reductions in our direct operational output</span> as of the current fiscal year."
                                    </p>
                                </div>
                            </div>

                            <div className="bg-obsidian-400 rounded-lg p-4 border border-crimson/30">
                                <h4 className="text-crimson font-semibold text-sm mb-2">🔍 THE REALITY</h4>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between p-2 bg-crimson/10 rounded">
                                        <span className="text-gray-300 text-sm">Scope 1 Emissions Trend</span>
                                        <span className="text-crimson font-bold">+14.2% YoY ↑</span>
                                    </div>
                                    <div className="flex items-center justify-between p-2 bg-crimson/10 rounded">
                                        <span className="text-gray-300 text-sm">Historical Carbon Pathway</span>
                                        <span className="text-crimson font-bold">Metric Tons CO2e</span>
                                    </div>
                                    <div className="flex items-center justify-between p-2 bg-crimson/10 rounded">
                                        <span className="text-gray-300 text-sm">Discrepancy Magnitude</span>
                                        <span className="text-crimson font-bold text-lg">42.5%</span>
                                    </div>
                                    <div className="flex items-center justify-between p-2 bg-crimson/10 rounded">
                                        <span className="text-gray-300 text-sm">Projected vs Actual</span>
                                        <span className="text-crimson font-bold">+8.2M tons CO2e</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Split View: Document + Chart */}
            <div className="grid grid-cols-2 gap-6">
                <DocumentViewer />
                <CarbonTrendChart data={mockCarbonTrendData} />
            </div>

            {/* Audit Trail */}
            <AuditTrail items={mockAuditTrail} />
        </div>
    );
};
