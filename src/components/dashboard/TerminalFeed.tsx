import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Trash2, Download, Terminal } from 'lucide-react';

const terminalLogs = [
  { type: 'SYS', message: 'Command interface initialized', timestamp: '00:00:01' },
  { type: 'SAT', message: 'Orbital node synchronized', timestamp: '00:00:02' },
  { type: 'NAV', message: 'Global triangulation locked', timestamp: '00:00:03' },
  { type: 'CRYPTO', message: 'Encrypted channel established', timestamp: '00:00:04' },
  { type: 'DEF', message: 'Orbital defense grid active', timestamp: '00:00:05' },
  { type: 'SYS', message: 'Telemetry stream online', timestamp: '00:00:06' },
  { type: 'SAT', message: 'Asset tracking engaged - 47 units', timestamp: '00:00:07' },
  { type: 'NAV', message: 'Route calculation complete', timestamp: '00:00:08' },
  { type: 'CRYPTO', message: 'Key rotation initiated', timestamp: '00:00:09' },
  { type: 'DEF', message: 'Perimeter scan: CLEAR', timestamp: '00:00:10' },
  { type: 'SYS', message: 'System diagnostics: NOMINAL', timestamp: '00:00:11' },
  { type: 'SAT', message: 'Signal strength: OPTIMAL', timestamp: '00:00:12' },
  { type: 'NAV', message: 'Waypoint delta: 0.003 AU', timestamp: '00:00:13' },
  { type: 'CRYPTO', message: 'Secure handshake verified', timestamp: '00:00:14' },
  { type: 'DEF', message: 'Threat matrix updated', timestamp: '00:00:15' },
];

const TerminalFeed = () => {
  const [logs, setLogs] = useState(terminalLogs.slice(0, 5));
  const [isPaused, setIsPaused] = useState(false);
  const [logIndex, setLogIndex] = useState(5);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setLogs(prev => {
        const newLog = terminalLogs[logIndex % terminalLogs.length];
        const updatedLog = {
          ...newLog,
          timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        };
        return [...prev.slice(-14), updatedLog];
      });
      setLogIndex(prev => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused, logIndex]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'SYS': return 'text-primary';
      case 'SAT': return 'text-secondary';
      case 'NAV': return 'text-orbitex-purple';
      case 'CRYPTO': return 'text-accent';
      case 'DEF': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const clearLogs = () => setLogs([]);

  return (
    <div className="glass-panel hud-border rounded-lg overflow-hidden h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-primary/20">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary" />
          <span className="font-orbitron text-xs text-primary uppercase tracking-wider">
            Encrypted Terminal Feed
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsPaused(!isPaused)}
            className="hud-button p-2"
          >
            {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
          <button onClick={clearLogs} className="hud-button p-2">
            <Trash2 className="w-3 h-3" />
          </button>
          <button className="hud-button p-2">
            <Download className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Terminal content */}
      <div 
        ref={scrollRef}
        className="h-[280px] overflow-y-auto p-4 bg-background/50 scanlines"
      >
        <div className="space-y-1.5">
          {logs.map((log, index) => (
            <div 
              key={index} 
              className="font-mono text-xs flex gap-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="text-muted-foreground opacity-60">{log.timestamp}</span>
              <span className={`${getTypeColor(log.type)} font-bold`}>[{log.type}]</span>
              <span className="text-foreground/80">{log.message}</span>
            </div>
          ))}
          {/* Blinking cursor */}
          <div className="flex items-center gap-1">
            <span className="text-primary font-mono text-xs">{'>'}</span>
            <span className="w-2 h-4 bg-primary animate-pulse" />
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="flex gap-2 p-3 border-t border-primary/20 bg-muted/30">
        <button className="hud-button flex-1 text-[10px]">
          {isPaused ? 'Resume Feed' : 'Pause Feed'}
        </button>
        <button className="hud-button flex-1 text-[10px]" onClick={clearLogs}>
          Clear Logs
        </button>
        <button className="hud-button hud-button-primary flex-1 text-[10px]">
          Export Session
        </button>
      </div>
    </div>
  );
};

export default TerminalFeed;
