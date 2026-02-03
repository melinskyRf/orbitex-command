import { useState, useEffect } from 'react';
import { Activity, RefreshCw, History, FileText } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';

const generateData = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    time: i,
    signal: 85 + Math.random() * 15,
    stability: 98 + Math.random() * 2 - 1,
    load: 2.5 + Math.random() * 1.5,
    threat: Math.random() * 30,
  }));
};

const TelemetryPanel = () => {
  const [data, setData] = useState(generateData());
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newPoint = {
          time: prev[prev.length - 1].time + 1,
          signal: 85 + Math.random() * 15,
          stability: 98 + Math.random() * 2 - 1,
          load: 2.5 + Math.random() * 1.5,
          threat: Math.random() * 30,
        };
        return [...prev.slice(1), newPoint];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setData(generateData());
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const currentValues = data[data.length - 1];

  return (
    <div className="glass-panel hud-border rounded-lg overflow-hidden h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-primary/20">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <span className="font-orbitron text-xs text-primary uppercase tracking-wider">
            Telemetry & Analytics
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-secondary font-mono animate-pulse">● LIVE</span>
        </div>
      </div>

      {/* Telemetry charts grid */}
      <div className="grid grid-cols-2 gap-4 p-4">
        {/* Signal Integrity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-orbitron text-muted-foreground uppercase">Signal Integrity</span>
            <span className="text-sm font-mono text-primary">{currentValues.signal.toFixed(1)}%</span>
          </div>
          <div className="h-16 bg-muted/30 rounded overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="signalGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(185, 100%, 50%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(185, 100%, 50%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                  type="monotone" 
                  dataKey="signal" 
                  stroke="hsl(185, 100%, 50%)" 
                  strokeWidth={1.5}
                  fill="url(#signalGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orbital Stability */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-orbitron text-muted-foreground uppercase">Orbital Stability</span>
            <span className="text-sm font-mono text-secondary">Δ {(currentValues.stability - 98).toFixed(3)} km</span>
          </div>
          <div className="h-16 bg-muted/30 rounded overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line 
                  type="monotone" 
                  dataKey="stability" 
                  stroke="hsl(140, 70%, 45%)" 
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Encrypted Channel Load */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-orbitron text-muted-foreground uppercase">Channel Load</span>
            <span className="text-sm font-mono text-accent">{currentValues.load.toFixed(2)} Gbps</span>
          </div>
          <div className="h-16 bg-muted/30 rounded overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="loadGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(35, 100%, 50%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(35, 100%, 50%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                  type="monotone" 
                  dataKey="load" 
                  stroke="hsl(35, 100%, 50%)" 
                  strokeWidth={1.5}
                  fill="url(#loadGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Threat Scan Activity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-orbitron text-muted-foreground uppercase">Threat Scan</span>
            <span className="text-sm font-mono text-destructive/80">{currentValues.threat.toFixed(0)}%</span>
          </div>
          <div className="h-16 bg-muted/30 rounded overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="threatGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(0, 85%, 55%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(0, 85%, 55%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                  type="monotone" 
                  dataKey="threat" 
                  stroke="hsl(0, 85%, 55%)" 
                  strokeWidth={1.5}
                  fill="url(#threatGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="flex gap-2 p-3 border-t border-primary/20 bg-muted/30">
        <button 
          className={`hud-button flex-1 flex items-center justify-center gap-2 text-[10px] ${isRefreshing ? 'opacity-50' : ''}`}
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh Telemetry
        </button>
        <button className="hud-button flex-1 flex items-center justify-center gap-2 text-[10px]">
          <History className="w-3 h-3" />
          View Historical Data
        </button>
        <button className="hud-button hud-button-primary flex-1 flex items-center justify-center gap-2 text-[10px]">
          <FileText className="w-3 h-3" />
          Generate Report
        </button>
      </div>
    </div>
  );
};

export default TelemetryPanel;
