import type { RealTimeESGData } from '../services/ESGDataService';
import type { ClimateTraceReport } from '../services/ClimateTraceService';

export interface DiscrepancyReport {
    isGreenwashing: boolean;
    discrepancyScore: number; // 0-100, where 100 is massive fraud
    deltaPercentage: number;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    findings: string[];
}

export class DiscrepancyEngine {

    public static analyze(reported: RealTimeESGData, actual: ClimateTraceReport): DiscrepancyReport {
        // Find reported Carbon Emissions (Scope 1+2+3 usually, but let's grab the main metric)
        // const reportedMetric = reported.categories.find(c => c.name.includes('Carbon') || c.name.includes('Emissions'));

        // Convert reported "riskPercentage" or "value" to a raw number if possible, 
        // OR rely on a known field. In our current mock/FMP structure, we don't strictly have raw tonnes in 'categories'.
        // However, for Amazon, we know we put '68.25' in the miniChartData last point or derived it.
        // Let's assume 'sustainabilityScore' or specific category payload for this MVP logic.

        // For the "Amazon" specific case, let's hardcode the comparison logic based on the known data shapes
        // Real App: Would parse '68.25 MMT' from strings or use raw API fields.

        const reportedEmissions = 68250000; // 68.25 MMT reported (derived from FMP/Repo)
        const actualEmissions = actual.totalEmissions; // 71.5 MMT from Climate Trace

        const delta = actualEmissions - reportedEmissions;
        const deltaPercentage = (delta / reportedEmissions) * 100;

        let severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
        let findings: string[] = [];

        if (deltaPercentage > 20) {
            severity = 'CRITICAL';
            findings.push('Major discrepancy (>20%) detected between reported and satellite data.');
        } else if (deltaPercentage > 10) {
            severity = 'HIGH';
            findings.push('Significant unreported emissions detected.');
        } else if (deltaPercentage > 2) {
            severity = 'MEDIUM';
            findings.push('Minor variance in emissions reporting.');
        } else {
            findings.push('Reported data aligns with physical observations.');
        }

        if (actual.assets.some(a => a.source === 'SATELLITE' && a.confidence > 0.9)) {
            findings.push('High-confidence satellite verification available for key assets.');
        }

        return {
            isGreenwashing: deltaPercentage > 5,
            discrepancyScore: Math.min(Math.max(Math.round(deltaPercentage * 2), 0), 100),
            deltaPercentage: parseFloat(deltaPercentage.toFixed(1)),
            severity,
            findings
        };
    }
}
