import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getRiskTextClass } from '../../utils/riskColors';
import type { RiskLevel } from '../../utils/riskColors';

interface MetricCardProps {
    label: string;
    value: string | number;
    trend?: 'up' | 'down' | 'stable';
    trendValue?: string;
    riskLevel?: RiskLevel;
    icon?: React.ReactNode;
    badge?: React.ReactNode;
    className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
    label,
    value,
    trend,
    trendValue,
    riskLevel = 'LOW',
    icon,
    badge,
    className = ''
}) => {
    const textClass = getRiskTextClass(riskLevel);

    const getTrendIcon = () => {
        if (!trend) return null;

        switch (trend) {
            case 'up':
                return <TrendingUp className="w-4 h-4" />;
            case 'down':
                return <TrendingDown className="w-4 h-4" />;
            case 'stable':
                return <Minus className="w-4 h-4" />;
        }
    };

    const getTrendColor = () => {
        if (!trend) return '';

        // For risk metrics, up is bad (red), down is good (green)
        switch (trend) {
            case 'up':
                return 'text-crimson';
            case 'down':
                return 'text-emerald';
            case 'stable':
                return 'text-neon-yellow';
        }
    };

    return (
        <div className={`flex flex-col ${className}`}>
            <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">{label}</span>
                {badge}
            </div>
            <div className="flex items-end justify-between">
                <div className="flex items-center gap-2">
                    {icon}
                    <span className={`text-2xl font-bold ${textClass}`}>{value}</span>
                </div>
                {trend && trendValue && (
                    <div className={`flex items-center gap-1 text-xs ${getTrendColor()}`}>
                        {getTrendIcon()}
                        <span>{trendValue}</span>
                    </div>
                )}
            </div>
        </div>
    );
};
