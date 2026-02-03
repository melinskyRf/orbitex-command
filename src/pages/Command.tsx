import { useState, useEffect } from 'react';
import SplineBackground from '@/components/SplineBackground';
import CommandHeader from '@/components/CommandHeader';
import NavigationSidebar from '@/components/NavigationSidebar';
import CommandFooter from '@/components/CommandFooter';
import OrbitalViewPanel from '@/components/dashboard/OrbitalViewPanel';
import TerminalFeed from '@/components/dashboard/TerminalFeed';
import GlobalNavigationMap from '@/components/dashboard/GlobalNavigationMap';
import TelemetryPanel from '@/components/dashboard/TelemetryPanel';
import SystemModulesGrid from '@/components/dashboard/SystemModulesGrid';
import AlertSecurityPanel from '@/components/dashboard/AlertSecurityPanel';
import AccessSection from '@/components/dashboard/AccessSection';
import LoadingScreen from '@/components/LoadingScreen';

const Index = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  // Load Spline viewer script on mount
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer@1.12.46/build/spline-viewer.js';
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    // Small delay for fade-in effect
    setTimeout(() => setShowContent(true), 100);
  };

  return (
    <div className="relative min-h-screen">
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}

      {/* Main Content - hidden during loading */}
      <div className={`transition-opacity duration-500 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Spline 3D Background */}
        <SplineBackground />

        {/* Scanlines overlay */}
        <div className="fixed inset-0 z-10 pointer-events-none scanlines" />

        {/* Command Header */}
        <CommandHeader />

        {/* Navigation Sidebar */}
        <NavigationSidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />

        {/* Main Content */}
        <main className="relative z-20 pt-[72px] pl-56 min-h-screen">
          <div className="container mx-auto px-6 py-8 max-w-7xl">
            {/* Page Title */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  Command Interface Active
                </span>
              </div>
              <h1 className="font-orbitron text-2xl text-foreground tracking-wide">
                Command Overview
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Real-time orbital monitoring and defense coordination
              </p>
            </div>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Orbital View */}
              <OrbitalViewPanel />

              {/* Terminal Feed */}
              <TerminalFeed />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Global Navigation Map */}
              <GlobalNavigationMap />

              {/* Telemetry */}
              <TelemetryPanel />
            </div>

            {/* System Modules */}
            <div className="mb-8">
              <SystemModulesGrid />
            </div>

            {/* Alert Panel */}
            <div className="mb-8">
              <AlertSecurityPanel />
            </div>

            {/* Access Section */}
            <div className="mb-8">
              <AccessSection />
            </div>
          </div>

          {/* Footer */}
          <CommandFooter />
        </main>
      </div>
    </div>
  );
};

export default Index;
