import { Shield, Star, Globe, Zap, Target, Hexagon, Triangle, Diamond } from 'lucide-react';
import { AnimateOnScroll } from '@/hooks/use-scroll-animation';

interface Partner {
  name: string;
  icon: React.ElementType;
  type: string;
}

const partners: Partner[] = [
  { name: 'ASTRAL DEFENSE CORP', icon: Shield, type: 'Defense Contractor' },
  { name: 'ORBITAL DYNAMICS', icon: Star, type: 'Aerospace Systems' },
  { name: 'NEXUS COMMAND', icon: Globe, type: 'Global Operations' },
  { name: 'QUANTUM SHIELD', icon: Zap, type: 'Cybersecurity' },
  { name: 'VECTOR AEROSPACE', icon: Target, type: 'Navigation Systems' },
  { name: 'HELIX NETWORKS', icon: Hexagon, type: 'Communications' },
  { name: 'APEX INTELLIGENCE', icon: Triangle, type: 'Signal Analysis' },
  { name: 'PRISM DEFENSE', icon: Diamond, type: 'Space Systems' },
];

const PartnersSection = () => {
  return (
    <section className="relative z-20 py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-primary tracking-widest uppercase">Trusted Partners</span>
            <h2 className="font-orbitron text-3xl md:text-4xl text-foreground mt-4">
              Defense & Aerospace Partners
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Collaborating with leading organizations in defense, aerospace, and space technology sectors.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Partner logos grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {partners.map((partner, index) => (
            <AnimateOnScroll 
              key={partner.name} 
              animation="scale-in" 
              delay={index * 100}
            >
              <div className="glass-panel hud-border rounded-lg p-6 group hover:border-primary/60 transition-all duration-300 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg border border-primary/30 flex items-center justify-center bg-primary/5 group-hover:bg-primary/10 group-hover:border-primary/50 transition-all duration-300">
                  <partner.icon className="w-8 h-8 text-primary/70 group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-orbitron text-[10px] text-foreground tracking-wider mb-1">
                  {partner.name}
                </h3>
                <p className="text-[9px] text-muted-foreground uppercase tracking-wider">
                  {partner.type}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Scrolling logos bar */}
        <AnimateOnScroll animation="fade-in" delay={400}>
          <div className="relative overflow-hidden py-8 border-y border-primary/10">
            <div className="flex animate-scroll-logos gap-16">
              {[...partners, ...partners].map((partner, index) => (
                <div 
                  key={`scroll-${index}`}
                  className="flex items-center gap-3 whitespace-nowrap opacity-40 hover:opacity-100 transition-opacity"
                >
                  <partner.icon className="w-5 h-5 text-primary" />
                  <span className="font-orbitron text-xs text-muted-foreground tracking-wider">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>

        {/* Stats */}
        <AnimateOnScroll animation="fade-up" delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            <div className="text-center">
              <div className="font-orbitron text-4xl text-primary text-glow-cyan mb-2">50+</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Partner Organizations</div>
            </div>
            <div className="text-center">
              <div className="font-orbitron text-4xl text-primary text-glow-cyan mb-2">12</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Countries</div>
            </div>
            <div className="text-center">
              <div className="font-orbitron text-4xl text-primary text-glow-cyan mb-2">8</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="font-orbitron text-4xl text-primary text-glow-cyan mb-2">100%</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Mission Success</div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default PartnersSection;
