import { useState, useEffect } from 'react';
import { AlertTriangle, Shield, Check, Eye, X } from 'lucide-react';

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

const initialAlerts: Alert[] = [
  {
    id: 'a1',
    type: 'critical',
    message: 'UNIDENTIFIED ORBITAL OBJECT DETECTED',
    timestamp: '14:32:07 UTC',
    acknowledged: false,
  },
  {
    id: 'a2',
    type: 'warning',
    message: 'SIGNAL JAMMING SUSPECTED - SECTOR 7G',
    timestamp: '14:28:15 UTC',
    acknowledged: false,
  },
  {
    id: 'a3',
    type: 'critical',
    message: 'COLLISION RISK: HIGH - SAT-003 / DEBRIS-1247',
    timestamp: '14:25:42 UTC',
    acknowledged: false,
  },
  {
    id: 'a4',
    type: 'warning',
    message: 'ENCRYPTION KEY ROTATION REQUIRED',
    timestamp: '14:20:33 UTC',
    acknowledged: true,
  },
  {
    id: 'a5',
    type: 'info',
    message: 'SCHEDULED MAINTENANCE: 16:00 UTC',
    timestamp: '14:15:00 UTC',
    acknowledged: true,
  },
];

const AlertSecurityPanel = () => {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ));
  };

  const dismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(a => a.type === filter);

  const unacknowledgedCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <div className="glass-panel hud-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-primary/20">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-destructive animate-pulse" />
          <span className="font-orbitron text-xs text-primary uppercase tracking-wider">
            Alert & Security Panel
          </span>
          {unacknowledgedCount > 0 && (
            <span className="px-2 py-0.5 bg-destructive/20 border border-destructive/40 rounded text-[10px] font-mono text-destructive">
              {unacknowledgedCount} ACTIVE
            </span>
          )}
        </div>
        
        {/* Filter buttons */}
        <div className="flex items-center gap-1">
          {(['all', 'critical', 'warning', 'info'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2 py-1 text-[9px] font-orbitron uppercase rounded ${
                filter === f 
                  ? 'bg-primary/20 text-primary border border-primary/40' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts list */}
      <div className="max-h-[300px] overflow-y-auto">
        {filteredAlerts.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground text-sm">
            No alerts to display
          </div>
        ) : (
          <div className="divide-y divide-primary/10">
            {filteredAlerts.map((alert) => (
              <AlertItem 
                key={alert.id} 
                alert={alert} 
                onAcknowledge={acknowledgeAlert}
                onDismiss={dismissAlert}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface AlertItemProps {
  alert: Alert;
  onAcknowledge: (id: string) => void;
  onDismiss: (id: string) => void;
}

const AlertItem = ({ alert, onAcknowledge, onDismiss }: AlertItemProps) => {
  const typeStyles = {
    critical: {
      bg: 'bg-destructive/10',
      border: 'border-l-destructive',
      icon: <AlertTriangle className="w-4 h-4 text-destructive" />,
      text: 'text-destructive',
    },
    warning: {
      bg: 'bg-accent/10',
      border: 'border-l-accent',
      icon: <AlertTriangle className="w-4 h-4 text-accent" />,
      text: 'text-accent',
    },
    info: {
      bg: 'bg-primary/10',
      border: 'border-l-primary',
      icon: <Shield className="w-4 h-4 text-primary" />,
      text: 'text-primary',
    },
  };

  const style = typeStyles[alert.type];

  return (
    <div className={`p-4 ${style.bg} border-l-2 ${style.border} ${alert.acknowledged ? 'opacity-60' : ''}`}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 ${!alert.acknowledged ? 'animate-pulse' : ''}`}>
          {style.icon}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className={`font-orbitron text-xs ${style.text} ${!alert.acknowledged ? 'text-glow-' + alert.type : ''}`}>
            {alert.message}
          </p>
          <p className="text-[10px] text-muted-foreground font-mono mt-1">
            {alert.timestamp}
          </p>
        </div>

        <div className="flex items-center gap-1">
          {!alert.acknowledged && (
            <button 
              onClick={() => onAcknowledge(alert.id)}
              className="hud-button p-1.5 text-secondary"
              title="Acknowledge"
            >
              <Check className="w-3 h-3" />
            </button>
          )}
          <button 
            onClick={() => onAcknowledge(alert.id)}
            className="hud-button p-1.5"
            title="View Analysis"
          >
            <Eye className="w-3 h-3" />
          </button>
          <button 
            onClick={() => onDismiss(alert.id)}
            className="hud-button p-1.5 text-muted-foreground hover:text-destructive"
            title="Dismiss"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertSecurityPanel;
