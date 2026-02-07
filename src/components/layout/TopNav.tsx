import React from 'react';
import { useSearch } from '../../context/SearchContext';
import { Search, Bell, AlertTriangle, User } from 'lucide-react';

interface TopNavProps {
    ticker?: string;
    period?: string;
    fiscalYear?: string;
    hasAlert?: boolean;
}

export const TopNav: React.FC<TopNavProps> = ({
    period = 'FY 2023',
    fiscalYear = '',
    hasAlert = true
}) => {
    const { activeTicker, setTicker } = useSearch();

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            setTicker(e.currentTarget.value);
        }
    };

    return (
        <div className="h-16 bg-obsidian-400 border-b border-emerald/20 flex items-center justify-between px-6">
            {/* Left: Document Info */}
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 bg-obsidian-300 px-3 py-1.5 rounded border border-emerald/30 group focus-within:border-emerald/80 transition-all">
                    <Search className="w-4 h-4 text-gray-400 group-focus-within:text-emerald" />
                    <input
                        type="text"
                        defaultValue={activeTicker}
                        onKeyDown={handleKeyDown}
                        placeholder="SEARCH TICKER..."
                        className="bg-transparent border-none outline-none text-white font-mono placeholder:text-gray-600 w-24 focus:w-32 transition-all uppercase"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm">PERIOD:</span>
                    <span className="text-white font-semibold">{period}</span>
                </div>
                {fiscalYear && (
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400 text-sm">FISCAL YEAR:</span>
                        <span className="text-white font-semibold">{fiscalYear}</span>
                    </div>
                )}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4">
                {hasAlert && (
                    <button className="flex items-center gap-2 px-4 py-2 bg-crimson/20 border border-crimson rounded-lg text-crimson hover:bg-crimson/30 transition-all glow-crimson">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-sm font-semibold">HIGH RISK ALERT</span>
                    </button>
                )}

                <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-crimson rounded-full"></span>
                </button>

                <button className="px-4 py-2 bg-crimson border border-crimson rounded-lg text-white hover:bg-crimson/80 transition-all glow-crimson font-semibold text-sm">
                    Generate Report
                </button>

                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                    <User className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};
