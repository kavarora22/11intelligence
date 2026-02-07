import { getRiskTextClass } from '../../utils/riskColors';
import type { RiskLevel } from '../../utils/riskColors';

interface RiskBadgeProps {
    riskLevel: RiskLevel;
    className?: string;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ riskLevel, className = '' }) => {
    const textClass = getRiskTextClass(riskLevel);

    const getBgClass = () => {
        switch (riskLevel) {
            case 'EXTREME':
            case 'HIGH':
                return 'bg-crimson/20 border-crimson';
            case 'MEDIUM':
                return 'bg-neon-yellow/20 border-neon-yellow';
            case 'LOW':
            case 'VERIFIED':
                return 'bg-emerald/20 border-emerald';
            default:
                return 'bg-emerald/20 border-emerald';
        }
    };

    const getGlowClass = () => {
        if (riskLevel === 'EXTREME' || riskLevel === 'HIGH') {
            return 'glow-crimson';
        }
        return '';
    };

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${textClass} ${getBgClass()} ${getGlowClass()} ${className}`}
        >
            {riskLevel}
        </span>
    );
};
