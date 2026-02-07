export interface ClimateAsset {
    id: string;
    name: string;
    sector: string;
    co2e: number; // in tonnes
    confidence: number; // 0-1
    source: 'SATELLITE' | 'SENSOR' | 'INFERRED';
    coordinates: [number, number]; // lat, lon
}

export interface ClimateTraceReport {
    companyName: string;
    totalEmissions: number; // in tonnes
    assets: ClimateAsset[];
    lastVerified: string;
}

class ClimateTraceService {
    private static instance: ClimateTraceService;

    private constructor() { }

    public static getInstance(): ClimateTraceService {
        if (!ClimateTraceService.instance) {
            ClimateTraceService.instance = new ClimateTraceService();
        }
        return ClimateTraceService.instance;
    }

    // In a real production app, this would query the Climate TRACE API by asset ownership.
    // For this MVP, we return "Forensic" level data for specific target companies.
    public async fetchAssetEmissions(ticker: string): Promise<ClimateTraceReport> {
        // Simulate network latency for satellite data retrieval
        await new Promise(resolve => setTimeout(resolve, 1200));

        if (ticker === 'AMZN') {
            return {
                companyName: 'Amazon.com, Inc.',
                totalEmissions: 71500000, // 71.5 MMT (Higher than reported 68.25)
                lastVerified: '2024-06-01',
                assets: [
                    {
                        id: 'ct-amzn-01',
                        name: 'Logistics Center LGA9',
                        sector: 'Transportation',
                        co2e: 45000,
                        confidence: 0.92,
                        source: 'SATELLITE',
                        coordinates: [40.7128, -74.0060]
                    },
                    {
                        id: 'ct-amzn-02',
                        name: 'Data Center US-EAST-1',
                        sector: 'Power',
                        co2e: 1250000,
                        confidence: 0.88,
                        source: 'INFERRED',
                        coordinates: [38.9072, -77.0369]
                    },
                    {
                        id: 'ct-amzn-03',
                        name: ' Fulfillment Hub TX-4',
                        sector: 'Buildings',
                        co2e: 82000,
                        confidence: 0.95,
                        source: 'SENSOR',
                        coordinates: [32.7767, -96.7970]
                    }
                ]
            };
        }

        // Return empty/pending state for others
        return {
            companyName: ticker,
            totalEmissions: 0, // 0 signals "No Data / Pending Tasking"
            assets: [],
            lastVerified: new Date().toISOString()
        };
    }
}

export const climateTraceService = ClimateTraceService.getInstance();
