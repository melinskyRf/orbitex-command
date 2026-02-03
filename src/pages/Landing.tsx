import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Satellite, Globe, Radio, Eye, Brain, Network, MapPin, ChevronRight, Lock, Mail, Building2, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import SplineBackground from '@/components/SplineBackground';
import PartnersSection from '@/components/landing/PartnersSection';
import { AnimateOnScroll } from '@/hooks/use-scroll-animation';

const capabilities = [
  { icon: Satellite, title: 'Satellite Tracking Grid', description: 'Real-time monitoring and tracking of orbital assets across all altitude bands.' },
  { icon: Globe, title: 'Global Navigation Core', description: 'Secure positioning and route calculation for mission-critical operations.' },
  { icon: Radio, title: 'Signal & Spectrum Monitoring', description: 'RF analysis, interference detection, and spectrum management.' },
  { icon: Eye, title: 'Space Situational Awareness', description: 'Collision prediction, debris tracking, and orbital event monitoring.' },
  { icon: Lock, title: 'Cryptographic Command Layer', description: 'Military-grade encryption with automated key rotation protocols.' },
  { icon: Brain, title: 'AI Predictive Intelligence', description: 'Machine learning-powered trajectory and anomaly prediction.' },
  { icon: Network, title: 'Network Relay Matrix', description: 'Encrypted signal routing with automatic failover systems.' },
  { icon: MapPin, title: 'GEOINT & Tracking Fusion', description: 'Integrated orbital and geographic intelligence fusion.' },
];

const steps = [
  { number: '01', title: 'Submit a secure request', description: 'Complete the encrypted access request form with your organization details.' },
  { number: '02', title: 'Technical assessment', description: 'Our team evaluates your operational requirements and security protocols.' },
  { number: '03', title: 'Confidential proposal', description: 'Receive a tailored deployment proposal with pricing and timeline.' },
  { number: '04', title: 'Dedicated deployment', description: 'Secure installation and configuration for your organization.' },
];

const Landing = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    organization: '',
    email: '',
    purpose: '',
    clearance: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Request Submitted",
      description: "Your secure access request has been received. We will contact you within 48 hours.",
    });
    
    setFormData({ organization: '', email: '', purpose: '', clearance: '' });
    setIsSubmitting(false);
  };

  return (
    <div className="relative min-h-screen bg-background scroll-smooth">
      {/* Spline 3D Background */}
      <SplineBackground />

      {/* Scanlines overlay */}
      <div className="fixed inset-0 z-10 pointer-events-none scanlines" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-primary/20">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded border border-primary/50 flex items-center justify-center bg-primary/10">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-orbitron text-lg text-foreground tracking-wider">ORBITEX</h1>
              <p className="text-[10px] text-primary tracking-widest">COMMAND</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</a>
            <a href="#capabilities" className="text-sm text-muted-foreground hover:text-primary transition-colors">Capabilities</a>
            <a href="#partners" className="text-sm text-muted-foreground hover:text-primary transition-colors">Partners</a>
            <a href="#security" className="text-sm text-muted-foreground hover:text-primary transition-colors">Security</a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</a>
          </div>
          <Link to="/command">
            <Button variant="outline" className="hud-button text-xs">
              <Lock className="w-3 h-3 mr-2" />
              Access Command
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-20 min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <AnimateOnScroll animation="fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-xs font-mono text-primary tracking-wider">SECURE ORBITAL PLATFORM</span>
              </div>
            </AnimateOnScroll>
            
            <AnimateOnScroll animation="fade-up" delay={100}>
              <h1 className="font-orbitron text-5xl md:text-7xl lg:text-8xl text-foreground mb-4 tracking-wider">
                ORBITEX
                <span className="block text-primary text-glow-cyan">COMMAND</span>
              </h1>
            </AnimateOnScroll>
            
            <AnimateOnScroll animation="fade-up" delay={200}>
              <p className="font-orbitron text-lg md:text-xl text-muted-foreground mb-6 tracking-wide">
                Encrypted Orbital Navigation, Tracking & Defense Platform
              </p>
            </AnimateOnScroll>
            
            <AnimateOnScroll animation="fade-up" delay={300}>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                A secure command platform for satellite operations, encrypted communications, 
                and space situational awareness. Designed for authorized organizations requiring 
                mission-critical orbital intelligence.
              </p>
            </AnimateOnScroll>
            
            <AnimateOnScroll animation="fade-up" delay={400}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#contact">
                  <Button className="hud-button hud-button-primary px-8 py-6 text-sm">
                    <Shield className="w-4 h-4 mr-2" />
                    Request Secure Access
                  </Button>
                </a>
                <a href="#capabilities">
                  <Button variant="outline" className="hud-button px-8 py-6 text-sm">
                    View System Capabilities
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </div>
            </AnimateOnScroll>
          </div>
          
          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-20 py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <AnimateOnScroll animation="scale-in">
              <div className="glass-panel hud-border rounded-lg p-8 md:p-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-12 bg-primary" />
                  <h2 className="font-orbitron text-2xl md:text-3xl text-foreground">
                    What is ORBITEX COMMAND?
                  </h2>
                </div>
                
                <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                  ORBITEX COMMAND is a next-generation orbital command platform designed for 
                  high-security environments. It provides real-time satellite tracking, encrypted 
                  navigation, signal intelligence, and defense analytics through a unified control interface.
                </p>
                
                <p className="text-muted-foreground leading-relaxed">
                  Built for defense agencies, aerospace corporations, and authorized government 
                  organizations, ORBITEX COMMAND delivers unparalleled situational awareness 
                  and operational control across the entire orbital domain.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-10 border-t border-primary/20">
                  {[
                    { value: '99.9%', label: 'Uptime SLA' },
                    { value: 'AES-256', label: 'Encryption' },
                    { value: '<50ms', label: 'Latency' },
                    { value: '24/7', label: 'Monitoring' },
                  ].map((stat, index) => (
                    <AnimateOnScroll key={stat.label} animation="fade-up" delay={index * 100}>
                      <div className="text-center">
                        <div className="font-orbitron text-3xl text-primary text-glow-cyan mb-2">{stat.value}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                      </div>
                    </AnimateOnScroll>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="relative z-20 py-32">
        <div className="container mx-auto px-6">
          <AnimateOnScroll animation="fade-up">
            <div className="text-center mb-16">
              <span className="text-xs font-mono text-primary tracking-widest uppercase">System Modules</span>
              <h2 className="font-orbitron text-3xl md:text-4xl text-foreground mt-4">
                Platform Capabilities
              </h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                A comprehensive suite of orbital intelligence and defense modules.
              </p>
            </div>
          </AnimateOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, index) => (
              <AnimateOnScroll key={index} animation="scale-in" delay={index * 75}>
                <div className="glass-panel hud-border rounded-lg p-6 group hover:border-primary/60 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded border border-primary/30 flex items-center justify-center mb-4 bg-primary/5 group-hover:bg-primary/10 transition-colors">
                    <cap.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-orbitron text-sm text-foreground mb-2">{cap.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{cap.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <div id="partners">
        <PartnersSection />
      </div>

      {/* How It Works */}
      <section className="relative z-20 py-32">
        <div className="container mx-auto px-6">
          <AnimateOnScroll animation="fade-up">
            <div className="text-center mb-16">
              <span className="text-xs font-mono text-primary tracking-widest uppercase">Process</span>
              <h2 className="font-orbitron text-3xl md:text-4xl text-foreground mt-4">
                How It Works
              </h2>
            </div>
          </AnimateOnScroll>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {steps.map((step, index) => (
                <AnimateOnScroll key={index} animation={index % 2 === 0 ? 'slide-right' : 'slide-left'} delay={index * 100}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-16 h-16 rounded border border-primary/30 flex items-center justify-center bg-primary/5">
                      <span className="font-orbitron text-xl text-primary">{step.number}</span>
                    </div>
                    <div>
                      <h3 className="font-orbitron text-sm text-foreground mb-2">{step.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="relative z-20 py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <AnimateOnScroll animation="scale-in">
              <div className="glass-panel hud-border rounded-lg p-8 md:p-12 text-center">
                <Lock className="w-12 h-12 text-primary mx-auto mb-6" />
                <h2 className="font-orbitron text-2xl md:text-3xl text-foreground mb-6">
                  Military-Grade Security
                </h2>
                <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Built with military-grade encryption, isolated environments, and continuous 
                  monitoring to ensure mission-critical reliability. All communications are 
                  encrypted end-to-end with AES-256 and protected by multi-layer authentication protocols.
                </p>
                
                <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
                  {[
                    'End-to-End Encryption',
                    'Zero-Trust Architecture',
                    'SOC 2 Type II Compliant',
                    'Isolated Environments',
                  ].map((item, index) => (
                    <AnimateOnScroll key={item} animation="fade-up" delay={index * 100}>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-secondary" />
                        <span>{item}</span>
                      </div>
                    </AnimateOnScroll>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-20 py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <AnimateOnScroll animation="fade-up">
              <div className="text-center mb-12">
                <span className="text-xs font-mono text-primary tracking-widest uppercase">Get Started</span>
                <h2 className="font-orbitron text-3xl md:text-4xl text-foreground mt-4">
                  Request Secure Access
                </h2>
                <p className="text-muted-foreground mt-4">
                  Submit your access request. All inquiries are reviewed within 48 hours.
                </p>
              </div>
            </AnimateOnScroll>
            
            <AnimateOnScroll animation="scale-in" delay={100}>
              <form onSubmit={handleSubmit} className="glass-panel hud-border rounded-lg p-8">
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
                      <Building2 className="w-3 h-3" />
                      Organization Name
                    </label>
                    <Input 
                      value={formData.organization}
                      onChange={(e) => setFormData({...formData, organization: e.target.value})}
                      placeholder="Enter organization name"
                      required
                      className="bg-muted/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                  
                  <div>
                    <label className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
                      <Mail className="w-3 h-3" />
                      Contact Email
                    </label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="Enter contact email"
                      required
                      className="bg-muted/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                  
                  <div>
                    <label className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
                      <FileText className="w-3 h-3" />
                      Purpose of Use
                    </label>
                    <Textarea 
                      value={formData.purpose}
                      onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                      placeholder="Describe your intended use case"
                      required
                      className="bg-muted/50 border-primary/20 focus:border-primary min-h-[100px]"
                    />
                  </div>
                  
                  <div>
                    <label className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
                      <Shield className="w-3 h-3" />
                      Security Clearance Level
                    </label>
                    <Select 
                      value={formData.clearance}
                      onValueChange={(value) => setFormData({...formData, clearance: value})}
                    >
                      <SelectTrigger className="bg-muted/50 border-primary/20 focus:border-primary">
                        <SelectValue placeholder="Select clearance level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unclassified">Unclassified</SelectItem>
                        <SelectItem value="confidential">Confidential</SelectItem>
                        <SelectItem value="secret">Secret</SelectItem>
                        <SelectItem value="top-secret">Top Secret</SelectItem>
                        <SelectItem value="other">Other / Not Applicable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full hud-button hud-button-primary py-6"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>Processing Request...</>
                    ) : (
                      <>
                        <Shield className="w-4 h-4 mr-2" />
                        Submit Request
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 py-12 border-t border-primary/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-orbitron text-sm text-foreground">ORBITEX COMMAND</span>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-[10px] font-mono text-muted-foreground mb-1">
                SYSTEM VERSION: ORBITEX v1.0 | STATUS: SIMULATION MODE
              </p>
              <p className="text-xs text-muted-foreground max-w-md">
                ORBITEX COMMAND is a fictional visualization platform created for demonstration purposes only. 
                It does not control real satellites or networks.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
