import type { RiskLevel } from './riskColors';

// ESG Category type
export interface ESGCategory {
    id: string;
    name: string;
    riskPercentage: number;
    riskLevel: RiskLevel;
    trend: 'up' | 'down' | 'stable';
    trendValue: string;
    miniChartData: number[];
}

// Entity in watchlist
export interface WatchlistEntity {
    id: string;
    name: string;
    sector: string;
    riskIndicator: number;
    status: RiskLevel;
}

// Audit trail item
export interface AuditTrailItem {
    id: string;
    source: string;
    evidenceStatus: 'CONTRADICTED' | 'INCONSISTENT' | 'VERIFIED';
    aiConfidence: number;
    riskLevel: RiskLevel;
}

// Carbon trend data point
export interface CarbonDataPoint {
    year: string;
    value: number;
}

// Compliance update
export interface ComplianceUpdate {
    id: string;
    title: string;
    timestamp: string;
    verified: boolean;
}

// Credit Rating
export interface CreditRating {
    agency: string;
    rating: string;
    outlook: string;
    date: string;
}

// Mock ESG data - will be replaced with real data from Fortune 500 company
export const mockESGCategories: ESGCategory[] = [
    {
        id: 'e-01',
        name: 'Scope 1 Emissions',
        riskPercentage: 92,
        riskLevel: 'EXTREME',
        trend: 'up',
        trendValue: '+14.2% YoY',
        miniChartData: [45, 52, 58, 67, 78, 92],
    },
    {
        id: 'e-02',
        name: 'Water Scarcity Risk',
        riskPercentage: 84,
        riskLevel: 'HIGH',
        trend: 'up',
        trendValue: '+8.1%',
        miniChartData: [62, 68, 71, 76, 80, 84],
    },
    {
        id: 's-01',
        name: 'Board Diversity',
        riskPercentage: 42,
        riskLevel: 'MEDIUM',
        trend: 'down',
        trendValue: '-2.4%',
        miniChartData: [55, 52, 48, 45, 43, 42],
    },
    {
        id: 's-02',
        name: 'Supply Chain Ethics',
        riskPercentage: 73,
        riskLevel: 'HIGH',
        trend: 'stable',
        trendValue: '0%',
        miniChartData: [70, 72, 73, 73, 72, 73],
    },
    {
        id: 'g-01',
        name: 'Carbon Integrity',
        riskPercentage: 88,
        riskLevel: 'HIGH',
        trend: 'up',
        trendValue: '+15%',
        miniChartData: [55, 62, 70, 78, 83, 88],
    },
    {
        id: 'e-03',
        name: 'Waste Management',
        riskPercentage: 38,
        riskLevel: 'MEDIUM',
        trend: 'down',
        trendValue: '-5.2%',
        miniChartData: [50, 47, 44, 41, 39, 38],
    },
    {
        id: 's-03',
        name: 'Community Impact',
        riskPercentage: 56,
        riskLevel: 'MEDIUM',
        trend: 'up',
        trendValue: '+3.1%',
        miniChartData: [48, 50, 52, 54, 55, 56],
    },
    {
        id: 'g-02',
        name: 'Board Composition',
        riskPercentage: 65,
        riskLevel: 'MEDIUM',
        trend: 'stable',
        trendValue: '0%',
        miniChartData: [65, 64, 65, 66, 65, 65],
    },
    {
        id: 'g-03',
        name: 'Executive Pay',
        riskPercentage: 71,
        riskLevel: 'HIGH',
        trend: 'up',
        trendValue: '+12%',
        miniChartData: [55, 58, 62, 66, 69, 71],
    },
    {
        id: 'g-04',
        name: 'Audit Transparency',
        riskPercentage: 79,
        riskLevel: 'HIGH',
        trend: 'up',
        trendValue: '+6.8%',
        miniChartData: [68, 71, 73, 75, 77, 79],
    },
];

// Low risk version of categories
export const mockLowRiskCategories: ESGCategory[] = [
    {
        id: 'e-01',
        name: 'Carbon Emissions',
        riskPercentage: 11.2,
        riskLevel: 'LOW',
        trend: 'down',
        trendValue: '-12.4% YoY',
        miniChartData: [42, 38, 32, 25, 18, 11],
    },
    {
        id: 'e-02',
        name: 'Sustainable Energy',
        riskPercentage: 94.5,
        riskLevel: 'VERIFIED',
        trend: 'up',
        trendValue: '+15.2%',
        miniChartData: [60, 68, 75, 82, 90, 94],
    },
    {
        id: 'e-03',
        name: 'Waste Reduction',
        riskPercentage: 88,
        riskLevel: 'VERIFIED',
        trend: 'up',
        trendValue: '+4.8%',
        miniChartData: [75, 78, 80, 83, 85, 88],
    },
    {
        id: 's-01',
        name: 'Workforce Diversity',
        riskPercentage: 45.2,
        riskLevel: 'LOW',
        trend: 'up',
        trendValue: '+3.1%',
        miniChartData: [38, 40, 42, 43, 44, 45],
    },
    {
        id: 's-02',
        name: 'Community Impact',
        riskPercentage: 12,
        riskLevel: 'VERIFIED',
        trend: 'stable',
        trendValue: 'Target Achieved',
        miniChartData: [10, 11, 12, 12, 12, 12],
    },
    {
        id: 'g-01',
        name: 'Board Composition',
        riskPercentage: 92.1,
        riskLevel: 'VERIFIED',
        trend: 'stable',
        trendValue: 'Verified',
        miniChartData: [90, 91, 92, 92, 92, 92],
    },
    {
        id: 'g-02',
        name: 'Executive Alignment',
        riskPercentage: 15.4,
        riskLevel: 'LOW',
        trend: 'down',
        trendValue: '-2.4%',
        miniChartData: [20, 19, 18, 17, 16, 15],
    },
    {
        id: 'g-03',
        name: 'Audit Transparency',
        riskPercentage: 98.4,
        riskLevel: 'VERIFIED',
        trend: 'up',
        trendValue: '+1.2%',
        miniChartData: [95, 96, 97, 98, 98, 98],
    },
    {
        id: 'g-04',
        name: 'Data Integrity',
        riskPercentage: 8.5,
        riskLevel: 'LOW',
        trend: 'down',
        trendValue: '-5.1%',
        miniChartData: [15, 13, 11, 10, 9, 8],
    },
    {
        id: 'g-05',
        name: 'Privacy Protection',
        riskPercentage: 14.1,
        riskLevel: 'LOW',
        trend: 'stable',
        trendValue: '0%',
        miniChartData: [14, 14, 15, 14, 14, 14],
    },
];

export const mockWatchlistEntities: WatchlistEntity[] = [
    {
        id: 'w-01',
        name: 'Aura-Vantage Global',
        sector: 'Renewable Energy',
        riskIndicator: 94.2,
        status: 'EXTREME',
    },
    {
        id: 'w-02',
        name: 'TechCorp Industries',
        sector: 'Technology',
        riskIndicator: 78.5,
        status: 'HIGH',
    },
];

export const mockAuditTrail: AuditTrailItem[] = [
    {
        id: 'a-01',
        source: 'Sat-Imaging Carbon Bloom Index',
        evidenceStatus: 'CONTRADICTED',
        aiConfidence: 92,
        riskLevel: 'EXTREME',
    },
    {
        id: 'a-02',
        source: '3rd Party Logistics Fuel Ledger',
        evidenceStatus: 'INCONSISTENT',
        aiConfidence: 76,
        riskLevel: 'HIGH',
    },
];

export const mockCarbonTrendData: CarbonDataPoint[] = [
    { year: '2019', value: 4.2 },
    { year: '2020', value: 4.5 },
    { year: '2021', value: 5.1 },
    { year: '2022', value: 6.8 },
    { year: '2023', value: 8.2 },
    { year: '2024 (Proj)', value: 14.2 },
];

export const mockComplianceUpdates: ComplianceUpdate[] = [
    {
        id: 'c-01',
        title: 'Renewable Energy Credits verified',
        timestamp: '2 hours ago',
        verified: true,
    },
    {
        id: 'c-02',
        title: 'Board independence ratio updated',
        timestamp: '5 hours ago',
        verified: true,
    },
    {
        id: 'c-03',
        title: 'New ESG Filing for Q3 complete',
        timestamp: '1 day ago',
        verified: true,
    },
];
// Red-Team Report Type
export interface RedTeamReport {
    id: string;
    target: string;
    type: 'GREENWASHING' | 'OVERSIGHT' | 'DISCREPANCY' | 'SUPPLY_CHAIN';
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
    finding: string;
    status: 'ACTIVE' | 'RESOLVED' | 'MITIGATED';
    timestamp: string;
}

export const mockRedTeamReports: RedTeamReport[] = [
    {
        id: 'RT-001',
        target: 'Amazon.com, Inc.',
        type: 'GREENWASHING',
        severity: 'CRITICAL',
        finding: 'Conflict between net-zero claims and Scope 3 supply chain expansion.',
        status: 'ACTIVE',
        timestamp: '2024-02-05 09:15',
    },
    {
        id: 'RT-002',
        target: 'Tesla, Inc.',
        type: 'OVERSIGHT',
        severity: 'HIGH',
        finding: 'Inconsistent data in water usage reporting across Gigafactories.',
        status: 'MITIGATED',
        timestamp: '2024-02-04 14:22',
    },
    {
        id: 'RT-003',
        target: 'Exxon Mobil',
        type: 'DISCREPANCY',
        severity: 'CRITICAL',
        finding: 'Satellite methane detection 4x higher than reported leakage.',
        status: 'ACTIVE',
        timestamp: '2024-02-03 11:45',
    },
    {
        id: 'RT-004',
        target: 'Global Logistics Corp',
        type: 'SUPPLY_CHAIN',
        severity: 'MEDIUM',
        finding: 'Unverified Tier-2 transparency in SE Asian corridors.',
        status: 'RESOLVED',
        timestamp: '2024-01-29 16:30',
    }
];
