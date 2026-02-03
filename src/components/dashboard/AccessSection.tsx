import { Lock, Shield, Building } from 'lucide-react';

const AccessSection = () => {
  return (
    <div className="glass-panel hud-border rounded-lg overflow-hidden">
      <div className="relative px-8 py-12 text-center">
        {/* Background pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        {/* Decorative lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        {/* Lock icon */}
        <div className="relative inline-flex items-center justify-center w-16 h-16 mb-6">
          <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse-glow" />
          <div className="absolute inset-2 rounded-full border border-primary/30" />
          <Lock className="w-6 h-6 text-primary" />
        </div>

        {/* Content */}
        <h3 className="font-orbitron text-lg text-foreground mb-3 tracking-wide">
          SECURE ACCESS PROTOCOL
        </h3>
        
        <p className="text-sm text-muted-foreground max-w-lg mx-auto mb-6 leading-relaxed">
          <span className="text-primary font-semibold">ORBITEX COMMAND</span> is available exclusively through direct engagement with authorized organizations. 
          This platform requires verified credentials and organizational clearance.
        </p>

        {/* Feature badges */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-primary/20 bg-muted/30">
            <Shield className="w-3 h-3 text-secondary" />
            <span className="text-[10px] font-orbitron text-secondary uppercase">AES-256</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-primary/20 bg-muted/30">
            <Building className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-orbitron text-primary uppercase">Enterprise</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-primary/20 bg-muted/30">
            <Lock className="w-3 h-3 text-accent" />
            <span className="text-[10px] font-orbitron text-accent uppercase">Zero-Trust</span>
          </div>
        </div>

        {/* CTA Button */}
        <button className="relative group px-8 py-3 font-orbitron text-sm uppercase tracking-wider bg-primary/10 border border-primary/50 text-primary rounded hover:bg-primary/20 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,200,255,0.3)]">
          <span className="relative z-10 flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Request Secure Access
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        <p className="text-[10px] text-muted-foreground font-mono mt-4 uppercase tracking-wider">
          Authorized organizations only
        </p>

        {/* Corner decorations */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-primary/30" />
        <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-primary/30" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-primary/30" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-primary/30" />
      </div>
    </div>
  );
};

export default AccessSection;
