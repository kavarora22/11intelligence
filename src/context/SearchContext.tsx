import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface SearchContextType {
    activeTicker: string;
    setTicker: (ticker: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [activeTicker, setActiveTicker] = useState<string>('AMZN');

    const setTicker = (ticker: string) => {
        // Simple normalization
        setActiveTicker(ticker.toUpperCase());
    };

    return (
        <SearchContext.Provider value={{ activeTicker, setTicker }}>
            {children}
        </SearchContext.Provider>
    );
};

export const useSearch = (): SearchContextType => {
    const context = useContext(SearchContext);
    if (!context) {
        throw new Error('useSearch must be used within a SearchProvider');
    }
    return context;
};
