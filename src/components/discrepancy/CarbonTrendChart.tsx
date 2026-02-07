import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { CarbonDataPoint } from '../../utils/mockData';

interface CarbonTrendChartProps {
    data: CarbonDataPoint[];
}

export const CarbonTrendChart: React.FC<CarbonTrendChartProps> = ({ data }) => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold">CARBON TREND ANALYSIS</h3>
                <div className="flex items-center gap-2 px-3 py-1 bg-crimson/10 border border-crimson rounded">
                    <div className="w-2 h-2 bg-crimson rounded-full"></div>
                    <span className="text-crimson text-xs font-semibold">ALERT: DISCREPANCY</span>
                </div>
            </div>

            <div className="bg-obsidian-400 rounded-lg p-4 border border-crimson/30">
                <div className="mb-4">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                        TOTAL VERIFIED EMISSIONS (MMT CO2e)
                    </p>
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-bold text-crimson">
                            {data[data.length - 1]?.value.toFixed(1)}M
                        </span>
                        <span className="text-emerald text-sm mb-1">
                            vs 68.2M (Reported '24)
                        </span>
                    </div>
                </div>

                <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                        <XAxis
                            dataKey="year"
                            stroke="#666"
                            style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }}
                        />
                        <YAxis
                            stroke="#666"
                            domain={[40, 80]}
                            style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#0a0a0a',
                                border: '1px solid #FF0033',
                                borderRadius: '8px',
                                fontFamily: 'JetBrains Mono'
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#FF0033"
                            strokeWidth={3}
                            dot={{ fill: '#FF0033', r: 5 }}
                            style={{
                                filter: 'drop-shadow(0 0 8px #FF0033)',
                            }}
                        />
                    </LineChart>
                </ResponsiveContainer>

                <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-crimson"></div>
                        <span className="text-xs text-gray-400">Satellite-Verified Total</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-obsidian-300 rounded">
                        <span className="text-xs text-gray-400">Confidence:</span>
                        <span className="text-emerald font-bold text-sm">94.8%</span>
                    </div>
                </div>
            </div>

            <div className="bg-crimson/10 border border-crimson rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-full bg-crimson/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-crimson font-bold text-xl">!</span>
                    </div>
                    <div className="flex-1">
                        <h4 className="text-white font-semibold mb-1">DISCREPANCY DETECTED</h4>
                        <p className="text-crimson font-bold text-2xl mb-2">
                            +{((data[data.length - 1]?.value - 68.25) / 68.25 * 100).toFixed(1)}%
                        </p>
                        <p className="text-gray-300 text-sm">
                            Satellite analysis suggests total output exceeds the 2024 reported baseline of 68.25 MMT.
                            Major variances detected in <span className="text-crimson font-semibold">Scope 3 Supply Chain</span> activity.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
