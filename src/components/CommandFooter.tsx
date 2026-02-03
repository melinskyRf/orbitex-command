const CommandFooter = () => {
  return (
    <footer className="glass-panel border-t border-primary/20 mt-8">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* System version */}
          <div className="flex items-center gap-4 text-[10px] font-mono text-muted-foreground">
            <span>SYSTEM VERSION: <span className="text-primary">ORBITEX v1.0</span></span>
            <span className="w-px h-3 bg-primary/30" />
            <span>STATUS: <span className="text-secondary">SIMULATION MODE</span></span>
          </div>

          {/* Disclaimer */}
          <div className="text-[9px] text-muted-foreground/60 text-center max-w-xl leading-relaxed">
            <span className="text-primary/60 font-bold">DISCLAIMER:</span> ORBITEX COMMAND is a fictional visualization platform 
            created for demonstration purposes only. It does not control real satellites or networks.
          </div>

          {/* Copyright */}
          <div className="text-[10px] font-mono text-muted-foreground">
            © 2024 ORBITEX SYSTEMS
          </div>
        </div>

        {/* Bottom scan line */}
        <div className="absolute bottom-0 left-0 right-0 h-px overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-shimmer" 
               style={{ backgroundSize: '200% 100%' }} />
        </div>
      </div>
    </footer>
  );
};

export default CommandFooter;
