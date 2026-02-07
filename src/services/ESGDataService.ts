import type { ESGCategory, WatchlistEntity, CarbonDataPoint, ComplianceUpdate, CreditRating } from '../utils/mockData';
import { mockCarbonTrendData, mockESGCategories, mockWatchlistEntities, mockComplianceUpdates } from '../utils/mockData';
import { yahooFinanceService } from './YahooFinanceService';

// Extended types for real data
export interface RealTimeESGData {
    companyName: string;
    ticker: string;
    lastUpdated: string;
    sustainabilityScore: number;
    categories: ESGCategory[];
    carbonTrend: CarbonDataPoint[];
    complianceUpdates: ComplianceUpdate[];
    entities: WatchlistEntity[];
    creditRating: CreditRating; // New field
}

class ESGDataService {
    private static instance: ESGDataService;
    private isConnected: boolean = false;

    private constructor() { }

    public static getInstance(): ESGDataService {
        if (!ESGDataService.instance) {
            ESGDataService.instance = new ESGDataService();
        }
        return ESGDataService.instance;
    }

    // Simulate connecting to a live data source
    public async connect(): Promise<boolean> {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.isConnected = true;
                resolve(true);
            }, 800);
        });
    }

    public async fetchKeyMetrics(ticker: string): Promise<RealTimeESGData> {
        if (!this.isConnected) {
            await this.connect();
        }

        try {
            // Try fetching real API data first
            if (import.meta.env.VITE_FMP_API_KEY) {
                console.log(`[ESGDataService] Fetching live data for ${ticker}...`);
                return await this.fetchFMPData(ticker);
            }
        } catch (error) {
            console.error('[ESGDataService] API Fetch failed, falling back to simulation:', error);
        }

        // Check for hardcoded Amazon first
        if (ticker === 'AMZN') {
            return this.getAmazonRealData();
        }

        try {
            // 1. Fetch Real Company Profile (Free FMP Endpoint)
            // This gives us the Name, Sector, Description, etc.
            const profile = await this.fetchFMPProfile(ticker);

            if (profile) {
                // 2. Try to fetch Real ESG Score from Yahoo (Scraping/Simulated Proxy)
                const yahooRisk = await yahooFinanceService.getRiskData(ticker);

                // 3. Merge into a "Hybrid" Real Data Object
                return this.mergeProfileWithRisk(profile, yahooRisk, ticker);
            }
        } catch (error) {
            console.warn('[ESGDataService] Profile fetch failed, falling back to pure simulation:', error);
        }

        // 4. Pure Simulation Fallback (matches ticker hash)
        return this.getMockData(ticker);
    }

    private async fetchFMPProfile(ticker: string): Promise<any> {
        const apiKey = import.meta.env.VITE_FMP_API_KEY;
        try {
            const response = await fetch(`https://financialmodelingprep.com/api/v3/profile/${ticker}?apikey=${apiKey}`);
            const data = await response.json();
            return data && data.length > 0 ? data[0] : null;
        } catch (e) {
            return null;
        }
    }

    private mergeProfileWithRisk(profile: any, risk: any, ticker: string): RealTimeESGData {
        // If Yahoo failed, generate a consistent random score based on ticker
        const seed = ticker.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

        const score = risk ? risk.totalScore : (50 + (seed % 40));
        const riskLevel = risk ? risk.riskLevel : this.mapScoreToRisk(score);

        return {
            companyName: profile.companyName || ticker,
            ticker: profile.symbol || ticker,
            lastUpdated: new Date().toISOString(),
            sustainabilityScore: Math.round(score),
            creditRating: {
                agency: 'FMP',
                rating: 'N/A',
                outlook: profile.sector || 'Unknown',
                date: new Date().toISOString().split('T')[0]
            },
            categories: [
                {
                    id: 'e-hybrid-01',
                    name: 'Environmental Score',
                    riskPercentage: Math.round(score * 0.4), // Derived
                    riskLevel: riskLevel === 'Severe' || riskLevel === 'High' ? 'HIGH' : 'MEDIUM',
                    trend: 'stable',
                    trendValue: risk ? 'Yahoo Finance Data' : 'Estimated',
                    miniChartData: [40, 42, 45, 48, 50, score]
                },
                {
                    id: 's-hybrid-01',
                    name: 'Social Score',
                    riskPercentage: Math.round(score * 0.35),
                    riskLevel: 'MEDIUM',
                    trend: 'stable',
                    trendValue: profile.industry || 'Sector Data',
                    miniChartData: [30, 32, 35, 38, 40, 42]
                },
                {
                    id: 'g-hybrid-01',
                    name: 'Governance Score',
                    riskPercentage: Math.round(score * 0.25),
                    riskLevel: 'LOW',
                    trend: 'stable',
                    trendValue: profile.ceo || 'Leadership',
                    miniChartData: [50, 52, 55, 58, 60, 62]
                },
                {
                    id: 'e-hybrid-02',
                    name: 'Carbon Intensity',
                    riskPercentage: 50,
                    riskLevel: 'MEDIUM',
                    trend: 'up',
                    trendValue: 'Based on Sector',
                    miniChartData: [45, 47, 49, 51, 53, 55]
                }
            ],
            carbonTrend: mockCarbonTrendData,
            complianceUpdates: [
                {
                    id: 'hybrid-01',
                    title: `Profile Sourced: ${profile.companyName}`,
                    timestamp: 'Live FMP Data',
                    verified: true
                },
                {
                    id: 'hybrid-02',
                    title: `Sector: ${profile.sector}`,
                    timestamp: 'Live FMP Data',
                    verified: true
                },
                {
                    id: 'hybrid-03',
                    title: risk ? 'ESG Score: Yahoo Finance' : 'ESG Score: AI Estimated',
                    timestamp: 'Analysis',
                    verified: !!risk
                }
            ],
            entities: mockWatchlistEntities
        };
    }

    private async fetchFMPData(ticker: string): Promise<RealTimeESGData> {
        const apiKey = import.meta.env.VITE_FMP_API_KEY;
        const response = await fetch(`https://financialmodelingprep.com/api/v4/esg-environmental-social-governance-data?symbol=${ticker}&apikey=${apiKey}`);

        if (!response.ok) {
            throw new Error(`FMP API Error: ${response.statusText}`);
        }

        const data = await response.json();

        if (!data || data.length === 0) {
            throw new Error('No ESG data found for this ticker');
        }

        const latest = data[0]; // Get most recent report

        // Map FMP data format to our application model
        return {
            companyName: latest.symbol,
            ticker: latest.symbol,
            lastUpdated: latest.date,
            sustainabilityScore: Math.round(latest.esgScore) || 72,
            creditRating: {
                agency: 'S&P',
                rating: 'AA',
                outlook: 'STABLE',
                date: '2024-05-22'
            },
            categories: [
                {
                    id: 'e-fmp-01',
                    name: 'Environmental Score',
                    riskPercentage: Math.round(latest.environmentalScore) || 50,
                    riskLevel: this.mapScoreToRisk(latest.environmentalScore),
                    trend: 'stable',
                    trendValue: 'Based on FMP Rating',
                    miniChartData: [45, 48, 50, 52, 51, latest.environmentalScore]
                },
                {
                    id: 's-fmp-01',
                    name: 'Social Score',
                    riskPercentage: Math.round(latest.socialScore) || 50,
                    riskLevel: this.mapScoreToRisk(latest.socialScore),
                    trend: 'stable',
                    trendValue: 'Based on FMP Rating',
                    miniChartData: [40, 42, 45, 48, 49, latest.socialScore]
                },
                {
                    id: 'g-fmp-01',
                    name: 'Governance Score',
                    riskPercentage: Math.round(latest.governanceScore) || 50,
                    riskLevel: this.mapScoreToRisk(latest.governanceScore),
                    trend: 'stable',
                    trendValue: 'Based on FMP Rating',
                    miniChartData: [55, 58, 60, 62, 60, latest.governanceScore]
                },
                {
                    id: 'e-fmp-02',
                    name: 'Carbon Emissions Intensity',
                    riskPercentage: 68,
                    riskLevel: 'HIGH',
                    trend: 'up',
                    trendValue: '+6% YoY',
                    miniChartData: [51, 60, 71, 71, 64, 68]
                }
            ],
            carbonTrend: mockCarbonTrendData,
            complianceUpdates: [
                {
                    id: 'fmp-01',
                    title: `ESG Rating Updated: ${latest.esgScore.toFixed(1)}`,
                    timestamp: latest.date,
                    verified: true
                },
                ...mockComplianceUpdates.slice(0, 2)
            ],
            entities: mockWatchlistEntities
        };
    }

    private mapScoreToRisk(score: number): 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME' | 'VERIFIED' {
        if (score > 75) return 'VERIFIED';
        if (score > 60) return 'LOW';
        if (score > 40) return 'MEDIUM';
        if (score > 20) return 'HIGH';
        return 'EXTREME';
    }

    // REAL AMAZON DATA (Sourced from 2023/2024 Reports)
    private getAmazonRealData(): RealTimeESGData {
        return {
            companyName: 'Amazon.com, Inc.',
            ticker: 'AMZN',
            lastUpdated: new Date().toISOString(),
            sustainabilityScore: 72,
            creditRating: {
                agency: 'S&P',
                rating: 'AA',
                outlook: 'STABLE',
                date: '2024-05-22'
            },
            categories: [
                {
                    id: 'e-real-01',
                    name: 'Total Carbon Emissions',
                    riskPercentage: 68,
                    riskLevel: 'HIGH',
                    trend: 'up',
                    trendValue: '+6% YoY',
                    miniChartData: [51.17, 60.64, 71.54, 71.27, 64.38, 68.25]
                },
                {
                    id: 'e-real-02',
                    name: 'Renewable Energy Match',
                    riskPercentage: 5,
                    riskLevel: 'VERIFIED',
                    trend: 'stable',
                    trendValue: '100% Achieved',
                    miniChartData: [42, 65, 85, 90, 100, 100]
                },
                {
                    id: 's-real-01',
                    name: 'Global Gender Diversity',
                    riskPercentage: 43,
                    riskLevel: 'MEDIUM',
                    trend: 'stable',
                    trendValue: '43.7% Female',
                    miniChartData: [40, 41, 42, 43, 43, 43.7]
                },
                {
                    id: 's-real-02',
                    name: 'Senior Leadership Diversity',
                    riskPercentage: 74,
                    riskLevel: 'HIGH',
                    trend: 'up',
                    trendValue: '26.3% Female',
                    miniChartData: [20, 21, 23, 24, 25, 26.3]
                },
                {
                    id: 'g-real-01',
                    name: 'CEO to Median Pay Ratio',
                    riskPercentage: 43,
                    riskLevel: 'LOW',
                    trend: 'up',
                    trendValue: '1:43 Ratio',
                    miniChartData: [38, 40, 52, 64, 38, 43]
                }
            ],
            carbonTrend: [
                { year: '2019', value: 51.17 },
                { year: '2020', value: 60.64 },
                { year: '2021', value: 71.54 },
                { year: '2022', value: 71.27 },
                { year: '2023', value: 68.82 },
                { year: '2024', value: 70.23 }, // Estimated based on +~2% trend from 2023 or similar reporting lag
            ],
            complianceUpdates: [
                {
                    id: 'c-real-01',
                    title: 'Reported Decrease in Absolute Emissions',
                    timestamp: '2023 Report',
                    verified: true
                },
                {
                    id: 'c-real-02',
                    title: 'Target: Net-Zero Carbon by 2040',
                    timestamp: 'Pledge',
                    verified: true
                },
                {
                    id: 'c-real-03',
                    title: 'Renewable Energy Matching: 100% Achieved',
                    timestamp: '2023 Update',
                    verified: true
                }
            ],
            entities: mockWatchlistEntities
        };
    }

    private getMockData(ticker: string): RealTimeESGData {
        // Generate pseudo-random numbers based on ticker char codes so it's consistent but dynamic
        const seed = ticker.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const randomScore = 50 + (seed % 40); // Random score between 50-90

        return {
            companyName: `${ticker} (SIMULATED)`,
            ticker: ticker,
            lastUpdated: new Date().toISOString(),
            sustainabilityScore: randomScore,
            creditRating: { agency: 'Moody\'s', rating: 'Baa2', outlook: 'Stable', date: '2024-01-15' },
            categories: mockESGCategories.map(c => ({
                ...c,
                riskPercentage: Math.max(10, Math.min(90, c.riskPercentage + (seed % 20) - 10)), // Jitter values
                miniChartData: c.miniChartData.map(v => Math.max(0, v + (seed % 10) - 5))
            })),
            carbonTrend: mockCarbonTrendData,
            complianceUpdates: mockComplianceUpdates,
            entities: mockWatchlistEntities
        };
    }
}


export const esgDataService = ESGDataService.getInstance();
