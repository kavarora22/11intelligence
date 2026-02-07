import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

export const TerminalFooter: React.FC = () => {
    const [confidence, setConfidence] = useState(92);
    const [terminalText, setTerminalText] = useState('');
    const fullText = '> HNL-AI ACTIVE | Analyzing ESG data streams...';

    // Typing animation effect
    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setTerminalText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 50);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed bottom-0 left-64 right-0 h-16 bg-obsidian-400 border-t border-emerald/30 flex items-center justify-between px-6 z-50">
            {/* Left: Terminal */}
            <div className="flex items-center gap-3 flex-1">
                <Activity className="w-5 h-5 text-emerald animate-pulse" />
                <div className="terminal px-4 py-2 flex-1">
                    <span className="text-emerald font-mono text-sm">
                        {terminalText}
                        <span className="animate-pulse">_</span>
                    </span>
                </div>
            </div>

            {/* Right: Confidence Gauge */}
            <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">AI Confidence</span>
                    <span className="text-emerald font-bold text-lg">{confidence}%</span>
                </div>

                <div className="w-32 h-2 bg-obsidian-300 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-emerald to-neon-blue glow-emerald"
                        initial={{ width: 0 }}
                        animate={{ width: `${confidence}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                    />
                </div>

                <div className="flex items-center gap-2 px-3 py-1 bg-emerald/10 border border-emerald/30 rounded">
                    <div className="w-2 h-2 bg-emerald rounded-full animate-pulse"></div>
                    <span className="text-emerald text-xs font-semibold font-mono">SYSTEM OPTIMAL</span>
                </div>
            </div>
        </div>
    );
};
