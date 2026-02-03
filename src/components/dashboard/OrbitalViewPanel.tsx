import { useEffect, useRef, useState, useCallback } from 'react';
import { Orbit, Eye, Target, Route, Loader2 } from 'lucide-react';
import Globe from 'react-globe.gl';

interface Satellite {
  id: string;
  name: string;
  orbit: 'LEO' | 'MEO' | 'GEO';
  status: 'ACTIVE' | 'STANDBY';
  lat: number;
  lng: number;
  alt: number;
}

const satellites: Satellite[] = [
  { id: 'SAT-001', name: 'ORION-7', orbit: 'LEO', status: 'ACTIVE', lat: 35, lng: -120, alt: 0.15 },
  { id: 'SAT-002', name: 'HELIOS-3', orbit: 'MEO', status: 'ACTIVE', lat: -20, lng: 45, alt: 0.35 },
  { id: 'SAT-003', name: 'TITAN-9', orbit: 'GEO', status: 'STANDBY', lat: 0, lng: 100, alt: 0.55 },
  { id: 'SAT-004', name: 'ATLAS-2', orbit: 'LEO', status: 'ACTIVE', lat: 50, lng: -30, alt: 0.12 },
  { id: 'SAT-005', name: 'NOVA-5', orbit: 'MEO', status: 'ACTIVE', lat: -45, lng: 170, alt: 0.4 },
];

// Generate orbital arcs for visualization
const generateArcs = () => {
  return [
    { startLat: 35, startLng: -120, endLat: -20, endLng: 45, color: ['#00d4ff', '#00ff88'] },
    { startLat: -20, startLng: 45, endLat: 0, endLng: 100, color: ['#00ff88', '#ffaa00'] },
    { startLat: 0, startLng: 100, endLat: 50, endLng: -30, color: ['#ffaa00', '#00d4ff'] },
    { startLat: 50, startLng: -30, endLat: -45, endLng: 170, color: ['#00d4ff', '#00ff88'] },
  ];
};

const OrbitalViewPanel = () => {
  const globeRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 400, height: 300 });

  // Update dimensions on resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Auto-rotate the globe
  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 0.5;
      globeRef.current.pointOfView({ altitude: 2.5 });
    }
  }, [isLoading]);

  const handleGlobeReady = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="glass-panel hud-border rounded-lg overflow-hidden h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-primary/20">
        <div className="flex items-center gap-2">
          <Orbit className="w-4 h-4 text-primary animate-spin" style={{ animationDuration: '10s' }} />
          <span className="font-orbitron text-xs text-primary uppercase tracking-wider">
            Orbital View Panel
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
          <span>ASSETS: {satellites.length}</span>
          <span className="w-px h-3 bg-primary/30" />
          <span>ACTIVE: {satellites.filter(s => s.status === 'ACTIVE').length}</span>
        </div>
      </div>

      {/* 3D Globe */}
      <div ref={containerRef} className="relative h-[300px]" style={{ background: 'hsl(220, 25%, 6%)' }}>
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/80">
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
              <span className="text-xs font-mono text-primary">LOADING ORBITAL DATA...</span>
            </div>
          </div>
        )}
        
        <Globe
          ref={globeRef}
          width={dimensions.width}
          height={dimensions.height}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
          showAtmosphere={true}
          atmosphereColor="#00d4ff"
          atmosphereAltitude={0.15}
          
          // Satellites as points
          pointsData={satellites}
          pointLat={(d: any) => d.lat}
          pointLng={(d: any) => d.lng}
          pointAltitude={(d: any) => d.alt}
          pointColor={(d: any) => d.status === 'ACTIVE' ? '#00ff88' : '#ffaa00'}
          pointRadius={0.5}
          pointsMerge={false}
          
          // Orbital arcs
          arcsData={generateArcs()}
          arcColor="color"
          arcDashLength={0.4}
          arcDashGap={0.2}
          arcDashAnimateTime={2000}
          arcStroke={0.5}
          
          onGlobeReady={handleGlobeReady}
        />

        {/* HUD Overlay */}
        <div className="absolute top-2 left-2 z-10 pointer-events-none">
          <div className="glass-panel px-2 py-1 rounded text-[9px] font-mono space-y-0.5">
            <div className="text-primary">ORBITAL TRACKING: ACTIVE</div>
            <div className="text-muted-foreground">MODE: 3D GLOBE VIEW</div>
          </div>
        </div>

        {/* Satellite Legend */}
        <div className="absolute bottom-2 right-2 z-10 pointer-events-none">
          <div className="glass-panel px-2 py-1 rounded text-[8px] font-mono space-y-0.5">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-muted-foreground">ACTIVE</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-muted-foreground">STANDBY</span>
            </div>
          </div>
        </div>

        {/* Scan line effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 z-10">
          <div className="absolute w-full h-1 bg-gradient-to-b from-primary/50 to-transparent animate-scan-line" />
        </div>
      </div>

      {/* Footer buttons */}
      <div className="flex gap-2 p-3 border-t border-primary/20 bg-muted/30">
        <button className="hud-button flex-1 flex items-center justify-center gap-2 text-[10px]">
          <Eye className="w-3 h-3" />
          View Orbital Details
        </button>
        <button className="hud-button flex-1 flex items-center justify-center gap-2 text-[10px]">
          <Target className="w-3 h-3" />
          Lock Tracking Target
        </button>
        <button className="hud-button hud-button-primary flex-1 flex items-center justify-center gap-2 text-[10px]">
          <Route className="w-3 h-3" />
          Simulate Trajectory
        </button>
      </div>
    </div>
  );
};

export default OrbitalViewPanel;
