import { useState } from 'react';
import { 
  LayoutDashboard, 
  Orbit, 
  Satellite, 
  Navigation, 
  Radio, 
  Shield, 
  Activity, 
  Boxes, 
  Lock, 
  KeyRound,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: 'overview', label: 'Command Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'orbital', label: 'Orbital Operations', icon: <Orbit className="w-4 h-4" /> },
  { id: 'satellite', label: 'Satellite Tracking', icon: <Satellite className="w-4 h-4" /> },
  { id: 'navigation', label: 'Navigation Systems', icon: <Navigation className="w-4 h-4" /> },
  { id: 'signal', label: 'Signal Intelligence', icon: <Radio className="w-4 h-4" /> },
  { id: 'defense', label: 'Defense & Alerts', icon: <Shield className="w-4 h-4" /> },
  { id: 'telemetry', label: 'Telemetry & Analytics', icon: <Activity className="w-4 h-4" /> },
  { id: 'modules', label: 'System Modules', icon: <Boxes className="w-4 h-4" /> },
  { id: 'security', label: 'Security Layer', icon: <Lock className="w-4 h-4" /> },
  { id: 'access', label: 'Request Access', icon: <KeyRound className="w-4 h-4" /> },
];

interface NavigationSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const NavigationSidebar = ({ activeSection, onSectionChange }: NavigationSidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside 
      className={`fixed left-0 top-[72px] bottom-0 z-40 glass-panel border-r border-primary/20 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-56'
      }`}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-muted border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      <nav className="py-4 h-full overflow-y-auto">
        <div className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`nav-item w-full flex items-center gap-3 ${
                activeSection === item.id ? 'active' : ''
              }`}
            >
              <span className={activeSection === item.id ? 'text-primary' : 'text-muted-foreground'}>
                {item.icon}
              </span>
              {!collapsed && (
                <span className="truncate">{item.label}</span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Bottom decoration */}
      {!collapsed && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-[8px] text-muted-foreground font-mono text-center border-t border-primary/10 pt-3">
            CLASSIFIED ACCESS LEVEL: ALPHA
          </div>
        </div>
      )}
    </aside>
  );
};

export default NavigationSidebar;
