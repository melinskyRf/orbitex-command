import { useState, useEffect } from 'react';
import { Shield, Radio, AlertTriangle, Lock, Satellite } from 'lucide-react';

const CommandHeader = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUTC = (date: Date) => {
    return date.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-primary/20">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo Section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Satellite className="w-8 h-8 text-primary animate-pulse-glow" />
              <div className="absolute inset-0 blur-md bg-primary/30 rounded-full" />
            </div>
            <div>
              <h1 className="font-orbitron text-xl font-bold text-primary text-glow-cyan tracking-wider">
                ORBITEX COMMAND
              </h1>
              <p className="text-[10px] text-muted-foreground font-mono tracking-widest uppercase">
                Encrypted Orbital Navigation, Tracking & Defense Platform
              </p>
            </div>
          </div>
        </div>

        {/* UTC Clock */}
        <div className="hidden md:block">
          <div className="font-mono text-sm text-primary/80 bg-muted/50 px-4 py-1.5 rounded border border-primary/20">
            {formatUTC(currentTime)}
          </div>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center gap-6">
          <StatusIndicator 
            icon={<Shield className="w-3.5 h-3.5" />}
            label="SYSTEM STATUS"
            value="OPERATIONAL"
            status="green"
          />
          <StatusIndicator 
            icon={<Lock className="w-3.5 h-3.5" />}
            label="ENCRYPTION"
            value="ACTIVE"
            status="green"
          />
          <StatusIndicator 
            icon={<AlertTriangle className="w-3.5 h-3.5" />}
            label="THREAT LEVEL"
            value="GREEN"
            status="green"
          />
          <StatusIndicator 
            icon={<Radio className="w-3.5 h-3.5" />}
            label="LINK STATUS"
            value="STABLE"
            status="green"
          />
        </div>
      </div>

      {/* Animated scan line */}
      <div className="absolute bottom-0 left-0 right-0 h-px overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent animate-shimmer" 
             style={{ backgroundSize: '200% 100%' }} />
      </div>
    </header>
  );
};

interface StatusIndicatorProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  status: 'green' | 'amber' | 'red';
}

const StatusIndicator = ({ icon, label, value, status }: StatusIndicatorProps) => {
  const statusColors = {
    green: 'text-secondary',
    amber: 'text-accent',
    red: 'text-destructive',
  };

  const glowColors = {
    green: 'text-glow-green',
    amber: 'text-glow-amber',
    red: 'text-glow-red',
  };

  return (
    <div className="hidden lg:flex items-center gap-2">
      <span className={`${statusColors[status]}`}>{icon}</span>
      <div className="flex flex-col">
        <span className="text-[9px] text-muted-foreground font-orbitron tracking-wider">{label}</span>
        <span className={`text-xs font-orbitron font-bold ${statusColors[status]} ${glowColors[status]}`}>
          {value}
        </span>
      </div>
      <div className={`status-dot status-dot-${status}`} />
    </div>
  );
};

export default CommandHeader;
