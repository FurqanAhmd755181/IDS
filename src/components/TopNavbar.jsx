
import { Bell, User, Settings, LogOut, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TopNavbar = ({ toggleSidebar, darkMode, setDarkMode }) => {
  return (
    <header className="bg-card border-b border-border px-3 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={toggleSidebar}
            className="text-muted-foreground hover:text-foreground p-2"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <div className="hidden sm:block">
            <h2 className="text-base lg:text-lg font-semibold text-foreground">Security Operations Center</h2>
            <p className="text-xs sm:text-sm text-muted-foreground">Real-time network protection</p>
          </div>
          <div className="block sm:hidden">
            <h2 className="text-base font-semibold text-foreground">cyTechPro</h2>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* System Status - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-2 bg-muted px-3 py-2 rounded-lg">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-foreground">Online</span>
          </div>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDarkMode(!darkMode)}
            className="text-muted-foreground hover:text-foreground p-2"
          >
            {darkMode ? (
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative text-muted-foreground hover:text-foreground p-2">
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full text-xs flex items-center justify-center text-white">
              3
            </span>
          </Button>

          {/* User Menu - Simplified on mobile */}
          <div className="flex items-center space-x-2 sm:space-x-3 bg-muted px-2 sm:px-3 py-2 rounded-lg">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-secondary rounded-full flex items-center justify-center">
              <User className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-foreground" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-foreground">Admin User</p>
              <p className="text-xs text-muted-foreground">Security Analyst</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
