
import { 
  Home, 
  Activity, 
  AlertTriangle, 
  History, 
  Settings,
  Database,
  BarChart2,
  HelpCircle,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen, currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'monitoring', label: 'Real-Time Monitoring', icon: Activity },
    { id: 'alerts', label: 'Intrusion Alerts', icon: AlertTriangle },
    { id: 'logs', label: 'Historical Logs', icon: History },
    { id: 'models', label: 'ML Model Manager', icon: BarChart2 },
    { id: 'network', label: 'Network Flow DB', icon: Database },
    { id: 'dataset', label: 'Dataset Manager', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help Center', icon: HelpCircle }
  ];

  const handleMenuClick = (itemId) => {
    setCurrentPage(itemId);
    // Close sidebar on mobile after selection
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`hidden lg:flex bg-card border-r border-border transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-16'
      } min-h-screen flex-col`}>
        {/* Logo Section */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <div className="w-5 h-5 border-2 border-white rounded-sm relative">
                <div className="absolute inset-1 bg-white rounded-sm opacity-60"></div>
              </div>
            </div>
            {isOpen && (
              <div className="min-w-0">
                <h1 className="text-lg font-bold text-foreground truncate">cyTechPro</h1>
                <p className="text-xs text-muted-foreground">IDS Platform</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? 'bg-secondary text-secondary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-secondary-foreground' : ''}`} />
                {isOpen && (
                  <span className="text-sm font-medium truncate">{item.label}</span>
                )}
                {!isOpen && (
                  <div className="absolute left-16 bg-card border border-border rounded-md px-2 py-1 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-lg whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Status Indicator */}
        <div className="p-4 border-t border-border">
          <div className={`flex items-center space-x-3 ${!isOpen && 'justify-center'}`}>
            <div className="w-3 h-3 bg-success rounded-full animate-pulse-glow flex-shrink-0"></div>
            {isOpen && (
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">System Active</p>
                <p className="text-xs text-muted-foreground truncate">All systems operational</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Mobile Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white rounded-sm relative">
                <div className="absolute inset-1 bg-white rounded-sm opacity-60"></div>
              </div>
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">NetSentinel</h1>
              <p className="text-xs text-muted-foreground">IDS Platform</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-secondary text-secondary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-secondary-foreground' : ''}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Status */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse-glow"></div>
            <div>
              <p className="text-sm font-medium text-foreground">System Active</p>
              <p className="text-xs text-muted-foreground">All systems operational</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
