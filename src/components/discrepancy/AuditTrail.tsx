import React from 'react';
import type { AuditTrailItem } from '../../utils/mockData';
import { RiskBadge } from '../ui/RiskBadge';

interface AuditTrailProps {
    items: AuditTrailItem[];
}

export const AuditTrail: React.FC<AuditTrailProps> = ({ items }) => {
    return (
        <div className="space-y-4">
            <h3 className="text-white font-semibold">Verification Audit Trail</h3>

            <div className="bg-obsidian-400 rounded-lg border border-emerald/20 overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-4 gap-4 px-6 py-3 bg-obsidian-300 border-b border-emerald/20">
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        Audit Source
                    </div>
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        Evidence Status
                    </div>
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        AI Confidence
                    </div>
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        Risk Level
                    </div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-emerald/10">
                    {items.map((item) => {
                        const getStatusColor = () => {
                            switch (item.evidenceStatus) {
                                case 'CONTRADICTED':
                                    return 'text-crimson';
                                case 'INCONSISTENT':
                                    return 'text-neon-yellow';
                                case 'VERIFIED':
                                    return 'text-emerald';
                            }
                        };

                        return (
                            <div
                                key={item.id}
                                className="grid grid-cols-4 gap-4 px-6 py-4"
                            >
                                {/* Audit Source */}
                                <div className="flex items-center">
                                    <span className="text-white text-sm">{item.source}</span>
                                </div>

                                {/* Evidence Status */}
                                <div className="flex items-center">
                                    <span className={`text-sm font-semibold ${getStatusColor()}`}>
                                        {item.evidenceStatus}
                                    </span>
                                </div>

                                {/* AI Confidence */}
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-2 bg-obsidian-500 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${item.aiConfidence >= 90 ? 'bg-emerald' :
                                                item.aiConfidence >= 70 ? 'bg-neon-yellow' :
                                                    'bg-crimson'
                                                }`}
                                            style={{ width: `${item.aiConfidence}%` }}
                                        />
                                    </div>
                                    <span className="text-white font-bold text-sm">{item.aiConfidence}%</span>
                                </div>

                                {/* Risk Level */}
                                <div className="flex items-center">
                                    <RiskBadge riskLevel={item.riskLevel} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
