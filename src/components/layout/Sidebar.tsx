import React from 'react';
import { Activity, FileText, TrendingUp, FileWarning, Settings } from 'lucide-react';

interface SidebarProps {
    activeView?: string;
    onViewChange?: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView = 'overview', onViewChange }) => {
    const menuItems = [
        { id: 'overview', label: 'Overview', icon: Activity },
        { id: 'filings', label: 'Current Filings', icon: FileText },
        { id: 'trends', label: 'Historical Trends', icon: TrendingUp },
        { id: 'reports', label: 'Red-Team Reports', icon: FileWarning },
    ];

    const systemItems = [
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="w-64 h-screen bg-obsidian-400 border-r border-emerald/20 flex flex-col">
            {/* Logo */}
            <div className="p-6 border-b border-emerald/20 flex flex-col items-center">
                <div className="relative group py-3 px-6 select-none">
                    {/* Retro Horror Framing Lines */}
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-crimson shadow-[0_0_15px_rgba(230,34,34,0.8)]"></div>
                    <div className="absolute -top-[6px] left-[10%] right-[10%] h-[1px] bg-crimson/40"></div>

                    <div className="flex flex-col items-center">
                        <span className="stranger-text text-5xl tracking-tighter">11-i</span>
                        <span className="stranger-title text-[8px] mt-1 whitespace-nowrap">11-Intelligence</span>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-crimson shadow-[0_0_15px_rgba(230,34,34,0.8)]"></div>
                    <div className="absolute -bottom-[6px] left-[10%] right-[10%] h-[1px] bg-crimson/40"></div>
                </div>
            </div>

            {/* Audit Console Section */}
            <div className="px-4 py-3">
                <h2 className="text-gray-500 text-xs font-semibold uppercase tracking-wider">
                    Audit Console
                </h2>
            </div>

            {/* Main Menu */}
            <nav className="flex-1 px-3">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeView === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => onViewChange?.(item.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all ${isActive
                                ? 'bg-emerald/10 text-emerald border-l-2 border-emerald'
                                : 'text-gray-400 hover:text-white hover:bg-obsidian-300'
                                }`}
                        >
                            <Icon className="w-5 h-5" />
                            <span className="text-sm font-medium">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* System Section */}
            <div className="px-4 py-3 border-t border-emerald/20">
                <h2 className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">
                    System
                </h2>
                {systemItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            onClick={() => onViewChange?.(item.id)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-obsidian-300 transition-all"
                        >
                            <Icon className="w-5 h-5" />
                            <span className="text-sm font-medium">{item.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* User Profile */}
            <div className="p-4 border-t border-emerald/20">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald to-neon-blue flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">KA</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-white text-sm font-medium">Kavish Arora</p>
                        <p className="text-gray-400 text-xs">Lead Auditor</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
