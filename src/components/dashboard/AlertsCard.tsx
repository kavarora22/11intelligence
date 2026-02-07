import React from 'react';
import { GlowCard } from '../ui/GlowCard';
import { MetricCard } from '../ui/MetricCard';
import { AlertTriangle } from 'lucide-react';

export const AlertsCard: React.FC = () => {
    return (
        <GlowCard riskLevel="HIGH" className="p-6">
            <MetricCard
                label="Active High-Risk Alerts"
                value="12"
                riskLevel="HIGH"
                icon={<AlertTriangle className="w-6 h-6 text-crimson" />}
                badge={
                    <span className="px-2 py-1 bg-crimson/20 border border-crimson rounded text-crimson text-xs font-semibold">
                        CRITICAL
                    </span>
                }
            />
            <p className="text-gray-400 text-xs mt-3">Requires immediate attention</p>
        </GlowCard>
    );
};
