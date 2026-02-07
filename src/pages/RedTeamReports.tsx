import React from 'react';
import { GlowCard } from '../components/ui/GlowCard';
import { mockRedTeamReports } from '../utils/mockData';
import { ShieldAlert, Terminal, Search, Activity, Cpu } from 'lucide-react';

export const RedTeamReports: React.FC = () => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header / System Status */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlowCard riskLevel="HIGH" className="md:col-span-2 p-6 flex items-center justify-between border-l-4 border-l-crimson">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-crimson/20 rounded-lg animate-pulse">
                            <ShieldAlert className="w-8 h-8 text-crimson" />
                        </div>
                        <div>
                            <h2 className="text-white font-bold text-xl tracking-tight">AUDIT CONSOLE ACTIVE</h2>
                            <p className="text-gray-400 text-sm font-mono mt-1">Cross-referencing satellite telemetry with corporate filings...</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-crimson font-mono text-sm mb-1 uppercase tracking-widest">System Load</div>
                        <div className="flex gap-1 justify-end">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className={`h-4 w-1.5 rounded-full ${i < 4 ? 'bg-crimson' : 'bg-crimson/20'}`} />
                            ))}
                        </div>
                    </div>
                </GlowCard>

                <GlowCard riskLevel="MEDIUM" className="p-6">
                    <div className="flex items-center justify-between pointer-events-none">
                        <div>
                            <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Active Probes</p>
                            <p className="text-2xl font-bold text-white">1,284</p>
                        </div>
                        <div className="p-3 bg-neon-yellow/10 rounded-lg text-neon-yellow">
                            <Cpu className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 h-1 w-full bg-obsidian-400 rounded-full overflow-hidden">
                        <div className="h-full bg-neon-yellow animate-shimmer" style={{ width: '65%' }}></div>
                    </div>
                </GlowCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Main Audit Log Table */}
                <div className="lg:col-span-3">
                    <GlowCard riskLevel="LOW" className="overflow-hidden border-t-0 bg-obsidian-400/50">
                        <div className="p-4 border-b border-white/5 bg-obsidian-300 flex items-center justify-between">
                            <h3 className="text-white font-semibold flex items-center gap-2">
                                <Terminal className="w-4 h-4 text-emerald" /> RED-TEAM FINDINGS
                            </h3>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 bg-obsidian-200 border border-white/10 rounded text-[10px] text-gray-400 hover:text-white transition-colors">EXPORT ALL</button>
                                <button className="px-3 py-1 bg-obsidian-200 border border-white/10 rounded text-[10px] text-gray-400 hover:text-white transition-colors">CLEAR LOGS</button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-obsidian-400 text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                                    <tr>
                                        <th className="px-6 py-3">ID</th>
                                        <th className="px-6 py-3">Target Entity</th>
                                        <th className="px-6 py-3">Attack Type</th>
                                        <th className="px-6 py-3">Severity</th>
                                        <th className="px-6 py-3">Status</th>
                                        <th className="px-6 py-3 text-right">Evidence</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {mockRedTeamReports.map((report) => (
                                        <tr key={report.id} className="hover:bg-white/5 transition-colors group">
                                            <td className="px-6 py-4 font-mono text-xs text-emerald">{report.id}</td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-white">{report.target}</div>
                                                <div className="text-[10px] text-gray-500 truncate max-w-xs">{report.finding}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-[10px] px-2 py-0.5 rounded border border-white/10 text-gray-400 bg-obsidian-300">
                                                    {report.type}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`text-[10px] font-bold ${report.severity === 'CRITICAL' ? 'text-crimson' :
                                                        report.severity === 'HIGH' ? 'text-orange-400' : 'text-neon-yellow'
                                                    }`}>
                                                    {report.severity}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={`w-1.5 h-1.5 rounded-full ${report.status === 'ACTIVE' ? 'bg-crimson animate-pulse' :
                                                            report.status === 'MITIGATED' ? 'bg-neon-yellow' : 'bg-emerald'
                                                        }`} />
                                                    <span className="text-[10px] text-gray-400">{report.status}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-xs text-emerald hover:underline font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                                    ACQUIRE DATA
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </GlowCard>
                </div>

                {/* Cyber Terminal / Active Operations */}
                <div className="lg:col-span-1 space-y-6">
                    <GlowCard riskLevel="HIGH" className="p-4 bg-black border-crimson/30">
                        <div className="flex items-center gap-2 mb-3 border-b border-crimson/20 pb-2">
                            <Search className="w-4 h-4 text-crimson" />
                            <span className="text-[10px] font-bold text-crimson uppercase tracking-widest">Active Operations</span>
                        </div>
                        <div className="font-mono text-[9px] space-y-2 text-gray-400 leading-tight">
                            <div className="flex gap-2">
                                <span className="text-crimson">[12:45:01]</span>
                                <span>Scanning AMZN Q4 Proxy Statement...</span>
                            </div>
                            <div className="flex gap-2">
                                <span className="text-crimson">[12:45:12]</span>
                                <span className="text-emerald">Matched: Carbon Leakage Point (S3)</span>
                            </div>
                            <div className="flex gap-2">
                                <span className="text-crimson">[12:45:22]</span>
                                <span>Decrypting Satellite Telemetry Stream #402...</span>
                            </div>
                            <div className="flex gap-2">
                                <span className="text-crimson">[12:45:35]</span>
                                <span className="text-white">Alert Triggered: IR Divergence \u003e 22%</span>
                            </div>
                            <div className="flex gap-2">
                                <span className="text-crimson">[12:45:45]</span>
                                <span className="animate-pulse">Waiting for manual validation...</span>
                            </div>
                        </div>
                    </GlowCard>

                    <GlowCard riskLevel="LOW" className="p-4 bg-obsidian-400 border-white/5">
                        <div className="flex items-center gap-2 mb-3">
                            <Activity className="w-4 h-4 text-emerald" />
                            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Network Stability</span>
                        </div>
                        <div className="flex items-end gap-1 h-12">
                            {[40, 60, 45, 70, 85, 30, 50, 65, 55, 60, 40, 75, 80, 50].map((h, i) => (
                                <div key={i} className="flex-1 bg-emerald/40 hover:bg-emerald transition-colors" style={{ height: `${h}%` }} />
                            ))}
                        </div>
                        <div className="mt-2 flex justify-between text-[8px] text-gray-500 font-mono">
                            <span>0ms</span>
                            <span>250ms</span>
                            <span>500ms</span>
                        </div>
                    </GlowCard>
                </div>
            </div>
        </div>
    );
};
