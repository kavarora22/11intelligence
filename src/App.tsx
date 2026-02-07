import { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { DiscrepancyView } from './pages/DiscrepancyView';
import { LowRiskView } from './pages/LowRiskView';
import { RedTeamReports } from './pages/RedTeamReports';
import { SearchProvider } from './context/SearchContext';
import './index.css';

function App() {
  const [activeView, setActiveView] = useState('overview');

  const renderView = () => {
    try {
      switch (activeView) {
        case 'overview':
          return <Dashboard />;
        case 'filings':
          return <DiscrepancyView />;
        case 'trends':
          return <LowRiskView />;
        case 'reports':
          return <RedTeamReports />;
        default:
          return <Dashboard />;
      }
    } catch (error) {
      console.error('Error rendering view:', error);
      return (
        <div className="p-8">
          <h1 className="text-2xl text-crimson">Error loading view</h1>
          <p className="text-gray-400 mt-4">{String(error)}</p>
        </div>
      );
    }
  };

  return (
    <SearchProvider>
      <DashboardLayout activeView={activeView} onViewChange={setActiveView}>
        {renderView()}
      </DashboardLayout>
    </SearchProvider>
  );
}

export default App;
