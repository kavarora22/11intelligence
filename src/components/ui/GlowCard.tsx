import React from 'react';
import { motion } from 'framer-motion';
import { getRiskBorderClass, getRiskGlowClass } from '../../utils/riskColors';
import type { RiskLevel } from '../../utils/riskColors';

interface GlowCardProps {
    children: React.ReactNode;
    riskLevel?: RiskLevel;
    className?: string;
    animate?: boolean;
}

export const GlowCard: React.FC<GlowCardProps> = ({
    children,
    riskLevel = 'LOW',
    className = '',
    animate = true
}) => {
    const borderClass = getRiskBorderClass(riskLevel);
    const glowClass = getRiskGlowClass(riskLevel);

    const CardComponent = animate ? motion.div : 'div';

    return (
        <CardComponent
            className={`bg-obsidian-300 rounded-lg p-4 ${borderClass} ${glowClass} ${className}`}
            {...(animate && {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.3 }
            })}
        >
            {children}
        </CardComponent>
    );
};
