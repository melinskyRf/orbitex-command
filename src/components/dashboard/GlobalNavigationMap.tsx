import { useState } from 'react';
import { Globe, Route, Shield, Focus } from 'lucide-react';

interface Region {
  id: string;
  name: string;
  x: number;
  y: number;
  type: 'secure' | 'restricted' | 'corridor';
}

const regions: Region[] = [
  { id: 'r1', name: 'North Atlantic Corridor', x: 35, y: 35, type: 'corridor' },
  { id: 'r2', name: 'Pacific Defense Zone', x: 80, y: 50, type: 'restricted' },
  { id: 'r3', name: 'European Command', x: 48, y: 32, type: 'secure' },
  { id: 'r4', name: 'Indian Ocean Route', x: 60, y: 55, type: 'corridor' },
  { id: 'r5', name: 'Arctic Monitoring', x: 50, y: 15, type: 'restricted' },
];

const GlobalNavigationMap = () => {
  const [showRoutes, setShowRoutes] = useState(true);
  const [showRestricted, setShowRestricted] = useState(true);
  const [focusedRegion, setFocusedRegion] = useState<string | null>(null);

  return (
    <div className="glass-panel hud-border rounded-lg overflow-hidden h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-primary/20">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-primary" />
          <span className="font-orbitron text-xs text-primary uppercase tracking-wider">
            Global Navigation Map
          </span>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input 
              type="checkbox" 
              checked={showRoutes}
              onChange={(e) => setShowRoutes(e.target.checked)}
              className="w-3 h-3 accent-primary"
            />
            <span className="text-[10px] text-muted-foreground">Routes</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input 
              type="checkbox" 
              checked={showRestricted}
              onChange={(e) => setShowRestricted(e.target.checked)}
              className="w-3 h-3 accent-destructive"
            />
            <span className="text-[10px] text-muted-foreground">Restricted</span>
          </label>
        </div>
      </div>

      {/* Map visualization */}
      <div className="relative h-[280px] bg-background/50 overflow-hidden">
        {/* World map grid background */}
        <div className="absolute inset-0 grid-pattern" />
        
        {/* Simplified world outline */}
        <svg 
          viewBox="0 0 100 60" 
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Continents simplified */}
          <g className="fill-muted/30 stroke-primary/20" strokeWidth="0.2">
            {/* North America */}
            <path d="M10,20 Q15,15 25,18 L28,25 Q25,32 18,30 Q12,28 10,20" />
            {/* South America */}
            <path d="M22,35 Q28,33 30,38 L28,48 Q24,52 22,48 Q20,42 22,35" />
            {/* Europe */}
            <path d="M42,18 Q50,15 55,20 L54,28 Q48,30 42,25 Q40,22 42,18" />
            {/* Africa */}
            <path d="M45,30 Q52,28 55,35 L52,48 Q48,52 45,45 Q43,38 45,30" />
            {/* Asia */}
            <path d="M55,15 Q70,12 80,20 L78,35 Q70,38 60,32 Q55,25 55,15" />
            {/* Australia */}
            <path d="M75,42 Q82,40 85,45 L83,50 Q78,52 75,48 Q74,45 75,42" />
          </g>

          {/* Secure routes */}
          {showRoutes && (
            <g className="stroke-secondary" strokeWidth="0.3" fill="none" strokeDasharray="1,1">
              <path d="M20,25 Q35,20 48,25" className="animate-pulse-glow" />
              <path d="M48,25 Q60,30 75,35" className="animate-pulse-glow" />
              <path d="M25,40 Q40,45 55,40" className="animate-pulse-glow" />
            </g>
          )}

          {/* Communication corridors */}
          {showRoutes && (
            <g className="stroke-primary/50" strokeWidth="0.2" fill="none">
              <circle cx="48" cy="25" r="15" strokeDasharray="2,2" className="animate-orbit" style={{ animationDuration: '20s' }} />
              <circle cx="70" cy="35" r="12" strokeDasharray="2,2" className="animate-orbit-reverse" style={{ animationDuration: '25s' }} />
            </g>
          )}
        </svg>

        {/* Region markers */}
        {regions.map((region) => (
          (region.type !== 'restricted' || showRestricted) && (
            <div
              key={region.id}
              className="absolute cursor-pointer group"
              style={{ left: `${region.x}%`, top: `${region.y}%`, transform: 'translate(-50%, -50%)' }}
              onClick={() => setFocusedRegion(focusedRegion === region.id ? null : region.id)}
            >
              <div className={`w-3 h-3 rounded-full ${
                region.type === 'secure' ? 'bg-secondary' :
                region.type === 'restricted' ? 'bg-destructive' :
                'bg-primary'
              } ${focusedRegion === region.id ? 'ring-2 ring-offset-1 ring-offset-background' : ''}`}>
                <div className={`absolute inset-0 rounded-full animate-ping ${
                  region.type === 'secure' ? 'bg-secondary' :
                  region.type === 'restricted' ? 'bg-destructive' :
                  'bg-primary'
                }`} style={{ animationDuration: '3s' }} />
              </div>
              
              {/* Label */}
              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                focusedRegion === region.id ? 'opacity-100' : ''
              }`}>
                <div className="glass-panel px-2 py-1 rounded text-[8px] font-mono whitespace-nowrap">
                  <div className="text-primary">{region.name}</div>
                  <div className={`uppercase ${
                    region.type === 'secure' ? 'text-secondary' :
                    region.type === 'restricted' ? 'text-destructive' :
                    'text-primary'
                  }`}>{region.type}</div>
                </div>
              </div>
            </div>
          )
        ))}

        {/* Legend */}
        <div className="absolute bottom-2 left-2 glass-panel px-2 py-1.5 rounded text-[8px] font-mono">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-muted-foreground">Secure</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-muted-foreground">Corridor</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-destructive" />
              <span className="text-muted-foreground">Restricted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="flex gap-2 p-3 border-t border-primary/20 bg-muted/30">
        <button 
          className={`hud-button hud-button-secondary flex-1 flex items-center justify-center gap-2 text-[10px] ${showRoutes ? 'border-secondary/60' : ''}`}
          onClick={() => setShowRoutes(!showRoutes)}
        >
          <Route className="w-3 h-3" />
          Toggle Secure Routes
        </button>
        <button 
          className={`hud-button flex-1 flex items-center justify-center gap-2 text-[10px] ${showRestricted ? 'border-destructive/40 text-destructive' : ''}`}
          onClick={() => setShowRestricted(!showRestricted)}
        >
          <Shield className="w-3 h-3" />
          Display Restricted Zones
        </button>
        <button className="hud-button hud-button-primary flex-1 flex items-center justify-center gap-2 text-[10px]">
          <Focus className="w-3 h-3" />
          Focus Region
        </button>
      </div>
    </div>
  );
};

export default GlobalNavigationMap;
