import React from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { TerminalFooter } from './TerminalFooter';

interface DashboardLayoutProps {
    children: React.ReactNode;
    activeView?: string;
    onViewChange?: (view: string) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
    children,
    activeView,
    onViewChange
}) => {
    return (
        <div className="flex h-screen bg-obsidian-500 overflow-hidden">
            <Sidebar activeView={activeView} onViewChange={onViewChange} />

            <div className="flex-1 flex flex-col">
                <TopNav />

                <main className="flex-1 overflow-auto custom-scrollbar pb-16">
                    <div className="p-6">
                        {children}
                    </div>
                </main>

                <TerminalFooter />
            </div>
        </div>
    );
};
