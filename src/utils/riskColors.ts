// Risk level type definition
export type RiskLevel = 'EXTREME' | 'HIGH' | 'MEDIUM' | 'LOW' | 'VERIFIED';

// Risk level to color mapping
export const getRiskColor = (riskLevel: RiskLevel): string => {
    switch (riskLevel) {
        case 'EXTREME':
        case 'HIGH':
            return '#FF0033'; // Electric Crimson
        case 'MEDIUM':
            return '#FFD60A'; // Neon Yellow
        case 'LOW':
        case 'VERIFIED':
            return '#00FF9F'; // Retro Emerald
        default:
            return '#00FF9F';
    }
};

// Get glow class based on risk level
export const getRiskGlowClass = (riskLevel: RiskLevel): string => {
    switch (riskLevel) {
        case 'EXTREME':
        case 'HIGH':
            return 'glow-crimson';
        case 'MEDIUM':
            return 'glow-blue';
        case 'LOW':
        case 'VERIFIED':
            return 'glow-emerald';
        default:
            return 'glow-emerald';
    }
};

// Get border breathe class based on risk level
export const getRiskBorderClass = (riskLevel: RiskLevel): string => {
    switch (riskLevel) {
        case 'EXTREME':
        case 'HIGH':
            return 'border-breathe-crimson';
        case 'MEDIUM':
            return 'border border-neon-yellow';
        case 'LOW':
        case 'VERIFIED':
            return 'border-breathe-emerald';
        default:
            return 'border-breathe-emerald';
    }
};

// Get text color class based on risk level
export const getRiskTextClass = (riskLevel: RiskLevel): string => {
    switch (riskLevel) {
        case 'EXTREME':
        case 'HIGH':
            return 'text-crimson';
        case 'MEDIUM':
            return 'text-neon-yellow';
        case 'LOW':
        case 'VERIFIED':
            return 'text-emerald';
        default:
            return 'text-emerald';
    }
};

// Calculate risk level from percentage
export const getRiskLevelFromPercentage = (percentage: number): RiskLevel => {
    if (percentage >= 90) return 'EXTREME';
    if (percentage >= 70) return 'HIGH';
    if (percentage >= 40) return 'MEDIUM';
    if (percentage >= 20) return 'LOW';
    return 'VERIFIED';
};
