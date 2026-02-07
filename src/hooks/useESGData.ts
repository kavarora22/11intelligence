import { useState, useEffect } from 'react';
import { esgDataService } from '../services/ESGDataService';
import type { RealTimeESGData } from '../services/ESGDataService';
import { climateTraceService } from '../services/ClimateTraceService';
import type { ClimateTraceReport } from '../services/ClimateTraceService';
import { DiscrepancyEngine } from '../utils/DiscrepancyEngine';
import type { DiscrepancyReport } from '../utils/DiscrepancyEngine';

interface UseESGDataResult {
    data: RealTimeESGData | null;
    verifiedData: ClimateTraceReport | null;
    discrepancy: DiscrepancyReport | null;
    loading: boolean;
    error: string | null;
    isConnected: boolean;
}

export const useESGData = (ticker: string = 'AMZN'): UseESGDataResult => {
    const [data, setData] = useState<RealTimeESGData | null>(null);
    const [verifiedData, setVerifiedData] = useState<ClimateTraceReport | null>(null);
    const [discrepancy, setDiscrepancy] = useState<DiscrepancyReport | null>(null);

    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [isConnected, setIsConnected] = useState<boolean>(false);

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            try {
                setLoading(true);
                // First simulate connection
                await esgDataService.connect();
                if (isMounted) setIsConnected(true);

                // Fetch both data streams in parallel
                const [reportedResult, actualResult] = await Promise.all([
                    esgDataService.fetchKeyMetrics(ticker),
                    climateTraceService.fetchAssetEmissions(ticker)
                ]);

                if (isMounted) {
                    setData(reportedResult);
                    setVerifiedData(actualResult);

                    // Run the audit
                    const auditResult = DiscrepancyEngine.analyze(reportedResult, actualResult);
                    setDiscrepancy(auditResult);

                    setLoading(false);
                }
            } catch (err) {
                if (isMounted) {
                    console.error('Audit Stack Error:', err);
                    setError('Failed to fetch real-time ESG data stream');
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [ticker]);

    return { data, verifiedData, discrepancy, loading, error, isConnected };
};
