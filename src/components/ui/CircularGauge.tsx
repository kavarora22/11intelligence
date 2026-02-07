import { motion } from 'framer-motion';
import { getRiskColor } from '../../utils/riskColors';
import type { RiskLevel } from '../../utils/riskColors';

interface CircularGaugeProps {
    value: number;
    maxValue?: number;
    riskLevel: RiskLevel;
    label?: string;
    size?: number;
}

export const CircularGauge: React.FC<CircularGaugeProps> = ({
    value,
    maxValue = 100,
    riskLevel,
    label = '',
    size = 120
}) => {
    const percentage = (value / maxValue) * 100;
    const circumference = 2 * Math.PI * 45; // radius = 45
    const strokeDashoffset = circumference - (percentage / 100) * circumference;
    const color = getRiskColor(riskLevel);

    return (
        <div className="flex flex-col items-center">
            <div className="relative" style={{ width: size, height: size }}>
                <svg className="transform -rotate-90" width={size} height={size}>
                    {/* Background circle */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r="45"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="8"
                        fill="none"
                    />
                    {/* Progress circle */}
                    <motion.circle
                        cx={size / 2}
                        cy={size / 2}
                        r="45"
                        stroke={color}
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        style={{
                            filter: `drop-shadow(0 0 8px ${color})`,
                        }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold" style={{ color }}>
                        {value}
                    </span>
                    <span className="text-xs text-gray-400">/{maxValue}</span>
                </div>
            </div>
            {label && <p className="mt-2 text-sm text-gray-400">{label}</p>}
        </div>
    );
};
