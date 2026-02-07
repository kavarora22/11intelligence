import React from 'react';
import type { ComplianceUpdate } from '../../utils/mockData';
import { CheckCircle } from 'lucide-react';

interface ComplianceUpdatesProps {
    updates: ComplianceUpdate[];
}

export const ComplianceUpdates: React.FC<ComplianceUpdatesProps> = ({ updates }) => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold">Recent Compliance Updates</h3>
                <button className="text-emerald text-sm hover:underline">View All Activity</button>
            </div>

            <div className="bg-obsidian-300 rounded-lg border border-emerald/20 p-4">
                <div className="space-y-3">
                    {updates.map((update) => (
                        <div key={update.id} className="flex items-start gap-3 p-3 bg-obsidian-400 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-emerald flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                                <p className="text-white text-sm font-medium">{update.title}</p>
                                <p className="text-gray-400 text-xs mt-1">{update.timestamp}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
