import React from 'react';

export const DocumentViewer: React.FC = () => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold">DOCUMENT: SEC FORM 10-K (HIGHLIGHTED)</h3>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <button className="hover:text-white">🔍</button>
                    <button className="hover:text-white">📄</button>
                    <button className="hover:text-white">⬇</button>
                </div>
            </div>

            <div className="bg-obsidian-400 rounded-lg p-6 border border-emerald/20 custom-scrollbar overflow-y-auto max-h-[600px]">
                <h2 className="text-white font-bold text-lg mb-4">Item 1. Business (Continued)</h2>

                <div className="space-y-4 text-gray-300 leading-relaxed font-sans">
                    <p>
                        Our commitment to sustainability is core to our long-term strategy. During the fiscal year ended December 31, 2023, we continued our trajectory towards reaching net-zero carbon emissions across our operations by 2040. The company reported total Scope 1 and Scope 2 greenhouse gas emissions of <span className="bg-emerald/20 text-emerald px-1 rounded">4.2 million metric tons of carbon dioxide equivalent (CO2e)</span>, a decrease of <span className="bg-emerald/20 text-emerald px-1 rounded">4% from the prior year</span>.
                    </p>

                    <p>
                        However, external logistics and supply chain variables remain volatile. Our Scope 3 emissions calculations incorporate data from over <span className="text-white">4,000 global suppliers</span>. We utilize a combination of spend-based and activity-based methodologies to estimate these values.
                    </p>

                    <div className="my-6 p-4 bg-crimson/10 border-l-4 border-crimson rounded">
                        <p className="text-white font-semibold mb-2">Discrepancy Detected:</p>
                        <p className="text-gray-300">
                            The reported logistics carbon intensity of <span className="bg-crimson/30 text-crimson px-1 rounded line-through">0.12 kg CO2e per parcel</span> contradicts the range in fuel consumption reported in Supplemental Schedule D (p. 142). We inferred carbon signals or under-reporting of approximately <span className="text-crimson font-bold">+6.0M metric tons</span> based on:
                        </p>
                        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                            <li>Satellite imaging carbon bloom data</li>
                            <li>Third-party logistics fuel ledgers</li>
                            <li>Regional air quality monitoring</li>
                        </ul>
                    </div>

                    <p>
                        We are investing in renewable energy projects to offset our operational footprint. As of the end of 2023, we enabled over <span className="text-white">2.5 GW</span> of renewable energy capacity. This enabled us to make significant strides towards our renewable energy targets, including regulatory changes and grid connectivity challenges.
                    </p>

                    <p>
                        Furthermore, our carbon credit acquisition program has focused on high-quality reforestation projects. We utilize a combination of spend-based and activity-based methodologies to estimate these values, which provide a robust framework for tracking our environmental investments and provide us a competitive advantage in corporate ESG transparency and compliance.
                    </p>

                    <div className="mt-6 p-4 bg-obsidian-300 rounded border border-emerald/20">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-12 h-12 rounded-full bg-emerald/20 flex items-center justify-center">
                                <span className="text-2xl">🤖</span>
                            </div>
                            <div>
                                <p className="text-emerald font-semibold text-sm">AI ASSIST COMMIT</p>
                                <p className="text-gray-400 text-xs">Confidence: 92%</p>
                            </div>
                        </div>
                        <p className="text-gray-300 text-sm">
                            Cross-referenced with 3rd party data sources. High confidence discrepancy detected in Scope 3 emissions reporting.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
