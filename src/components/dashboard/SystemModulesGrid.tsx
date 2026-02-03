import { 
  Satellite, 
  Navigation, 
  Radio, 
  Eye, 
  Key, 
  Brain, 
  Network, 
  Globe,
  ChevronRight,
  Activity
} from 'lucide-react';

interface ModuleCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: 'online' | 'standby' | 'offline';
}

const modules: ModuleCard[] = [
  {
    id: 'tracking',
    title: 'Satellite Tracking Grid',
    description: 'Real-time monitoring of orbital assets.',
    icon: <Satellite className="w-5 h-5" />,
    status: 'online',
  },
  {
    id: 'navigation',
    title: 'Global Navigation Core',
    description: 'Secure positioning and route calculation.',
    icon: <Navigation className="w-5 h-5" />,
    status: 'online',
  },
  {
    id: 'signal',
    title: 'Signal & Spectrum Monitoring',
    description: 'RF analysis and interference detection.',
    icon: <Radio className="w-5 h-5" />,
    status: 'online',
  },
  {
    id: 'awareness',
    title: 'Space Situational Awareness',
    description: 'Collision prediction and debris tracking.',
    icon: <Eye className="w-5 h-5" />,
    status: 'online',
  },
  {
    id: 'crypto',
    title: 'Cryptographic Command Layer',
    description: 'Key rotation and channel integrity.',
    icon: <Key className="w-5 h-5" />,
    status: 'online',
  },
  {
    id: 'ai',
    title: 'AI Predictive Intelligence',
    description: 'Trajectory and anomaly prediction.',
    icon: <Brain className="w-5 h-5" />,
    status: 'standby',
  },
  {
    id: 'relay',
    title: 'Network Relay Matrix',
    description: 'Encrypted signal routing and failover.',
    icon: <Network className="w-5 h-5" />,
    status: 'online',
  },
  {
    id: 'geoint',
    title: 'GEOINT & Tracking Fusion',
    description: 'Orbital and geographic data fusion.',
    icon: <Globe className="w-5 h-5" />,
    status: 'online',
  },
];

const SystemModulesGrid = () => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <span className="font-orbitron text-xs text-primary uppercase tracking-wider">
            System Modules
          </span>
        </div>
        <span className="text-[10px] text-muted-foreground font-mono">
          {modules.filter(m => m.status === 'online').length}/{modules.length} ACTIVE
        </span>
      </div>

      {/* Modules grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {modules.map((module) => (
          <ModuleCardComponent key={module.id} module={module} />
        ))}
      </div>
    </div>
  );
};

const ModuleCardComponent = ({ module }: { module: ModuleCard }) => {
  const statusStyles = {
    online: 'text-secondary',
    standby: 'text-accent',
    offline: 'text-destructive',
  };

  const statusDot = {
    online: 'status-dot-green',
    standby: 'status-dot-amber',
    offline: 'status-dot-red',
  };

  return (
    <div className="module-card group">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded bg-muted/50 ${statusStyles[module.status]}`}>
          {module.icon}
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-[9px] font-mono uppercase ${statusStyles[module.status]}`}>
            {module.status}
          </span>
          <div className={`status-dot ${statusDot[module.status]}`} />
        </div>
      </div>

      {/* Content */}
      <h3 className="font-orbitron text-xs text-foreground mb-1">{module.title}</h3>
      <p className="text-[10px] text-muted-foreground mb-4">{module.description}</p>

      {/* Actions */}
      <div className="flex gap-2 mt-auto">
        <button className="hud-button flex-1 text-[9px] py-1.5">
          Access Module
        </button>
        <button className="hud-button flex-1 text-[9px] py-1.5">
          View Status
        </button>
        <button className="hud-button hud-button-primary p-1.5">
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {/* Scan line decoration */}
      <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent animate-shimmer" 
             style={{ backgroundSize: '200% 100%' }} />
      </div>
    </div>
  );
};

export default SystemModulesGrid;
