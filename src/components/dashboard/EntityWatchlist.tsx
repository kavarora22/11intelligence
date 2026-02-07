import React from 'react';
import { RiskBadge } from '../ui/RiskBadge';
import type { WatchlistEntity } from '../../utils/mockData';
import { ExternalLink } from 'lucide-react';

interface EntityWatchlistProps {
    entities: WatchlistEntity[];
}

export const EntityWatchlist: React.FC<EntityWatchlistProps> = ({ entities }) => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Entity Watchlist - Risk High Priority</h2>
                <button className="text-emerald text-sm hover:underline">View All Watchlist</button>
            </div>

            <div className="bg-obsidian-300 rounded-lg border border-emerald/20 overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-5 gap-4 px-6 py-3 bg-obsidian-400 border-b border-emerald/20">
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        Entity Name
                    </div>
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        Sector
                    </div>
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        Risk Indicator
                    </div>
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        Status
                    </div>
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                        Action
                    </div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-emerald/10">
                    {entities.map((entity) => (
                        <div
                            key={entity.id}
                            className="grid grid-cols-5 gap-4 px-6 py-4 hover:bg-obsidian-400/50 transition-colors"
                        >
                            {/* Entity Name */}
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded bg-gradient-to-br from-crimson to-neon-pink flex items-center justify-center text-white text-xs font-bold">
                                    {entity.name.substring(0, 2).toUpperCase()}
                                </div>
                                <span className="text-white font-medium text-sm">{entity.name}</span>
                            </div>

                            {/* Sector */}
                            <div className="flex items-center">
                                <span className="text-gray-300 text-sm">{entity.sector}</span>
                            </div>

                            {/* Risk Indicator */}
                            <div className="flex items-center gap-3">
                                <div className="flex-1 h-2 bg-obsidian-400 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-crimson glow-crimson"
                                        style={{ width: `${entity.riskIndicator}%` }}
                                    />
                                </div>
                                <span className="text-crimson font-bold text-sm">{entity.riskIndicator}%</span>
                            </div>

                            {/* Status */}
                            <div className="flex items-center">
                                <RiskBadge riskLevel={entity.status} />
                            </div>

                            {/* Action */}
                            <div className="flex items-center">
                                <button className="flex items-center gap-1 text-emerald hover:text-emerald/80 transition-colors">
                                    <ExternalLink className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
