
import { useState } from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import Dashboard from './Dashboard';
import RealTimeMonitoring from './RealTimeMonitoring';
import IntrusionAlerts from './IntrusionAlerts';
import HistoricalLogs from './HistoricalLogs';
import MLModelManager from './MLModelManager';
import NetworkFlowDB from './NetworkFlowDB';
import DatasetManager from './DatasetManager';
import Settings from './Settings';
import HelpCenter from './HelpCenter';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false); // Default to closed on mobile
  const [darkMode, setDarkMode] = useState(true);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'monitoring':
        return <RealTimeMonitoring />;
      case 'alerts':
        return <IntrusionAlerts />;
      case 'logs':
        return <HistoricalLogs />;
      case 'models':
        return <MLModelManager />;
      case 'network':
        return <NetworkFlowDB />;
      case 'dataset':
        return <DatasetManager />;
      case 'settings':
        return <Settings />;
      case 'help':
        return <HelpCenter />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className={`min-h-screen flex w-full ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen flex w-full bg-background">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        <Sidebar 
          isOpen={sidebarOpen} 
          setIsOpen={setSidebarOpen}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <TopNavbar 
            toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background">
            <div className="container mx-auto px-3 sm:px-6 py-4 sm:py-8 max-w-full">
              {renderCurrentPage()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
