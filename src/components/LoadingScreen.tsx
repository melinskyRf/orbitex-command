import { useState, useEffect } from 'react';
import { Satellite, Shield, Lock, Radio, Activity } from 'lucide-react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const loadingSteps = [
  { icon: Shield, text: 'INITIALIZING SECURE CONNECTION', delay: 0 },
  { icon: Lock, text: 'ENCRYPTING COMMUNICATION CHANNELS', delay: 1000 },
  { icon: Satellite, text: 'SYNCHRONIZING ORBITAL NODES', delay: 2000 },
  { icon: Radio, text: 'ESTABLISHING UPLINK', delay: 3000 },
  { icon: Activity, text: 'LOADING COMMAND INTERFACE', delay: 4000 },
];

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 55); // ~5.5 seconds to reach 100%

    // Step updates
    loadingSteps.forEach((step, index) => {
      setTimeout(() => {
        setCurrentStep(index);
      }, step.delay);
    });

    // Exit animation and complete
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onLoadingComplete, 500);
    }, 5500);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(exitTimer);
    };
  }, [onLoadingComplete]);

  const CurrentIcon = loadingSteps[currentStep]?.icon || Shield;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Spline background */}
      <div className="absolute inset-0">
        {/* @ts-ignore */}
        <spline-viewer 
          url="https://prod.spline.design/LmTHTJ03Zt0QUssD/scene.splinecode"
          style={{ 
            width: '100%', 
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
          }}
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Scanlines */}
      <div className="absolute inset-0 scanlines pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center max-w-lg px-8">
        {/* Logo animation */}
        <div className="relative mb-12">
          {/* Outer ring */}
          <div className="absolute inset-0 w-32 h-32 -m-4 rounded-full border border-primary/20 animate-orbit" 
               style={{ animationDuration: '8s' }} />
          
          {/* Middle ring */}
          <div className="absolute inset-0 w-28 h-28 -m-2 rounded-full border border-primary/30 animate-orbit-reverse" 
               style={{ animationDuration: '6s' }} />
          
          {/* Inner glow */}
          <div className="absolute inset-0 w-24 h-24 rounded-full bg-primary/10 animate-pulse-glow blur-xl" />
          
          {/* Icon container */}
          <div className="relative w-24 h-24 rounded-full bg-muted/50 border border-primary/40 flex items-center justify-center backdrop-blur-sm">
            <Satellite className="w-10 h-10 text-primary animate-pulse" />
          </div>

          {/* Orbital dots */}
          {[0, 90, 180, 270].map((angle, i) => (
            <div
              key={angle}
              className="absolute w-2 h-2 rounded-full bg-primary animate-pulse"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${angle}deg) translateX(56px) translateY(-50%)`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>

        {/* Title */}
        <h1 className="font-orbitron text-3xl md:text-4xl text-primary text-glow-cyan tracking-widest mb-2 text-center">
          ORBITEX COMMAND
        </h1>
        <p className="text-[10px] md:text-xs text-muted-foreground font-mono tracking-[0.3em] mb-12 text-center">
          ENCRYPTED ORBITAL NAVIGATION PLATFORM
        </p>

        {/* Current step display */}
        <div className="flex items-center gap-3 mb-6 min-h-[24px]">
          <CurrentIcon className="w-4 h-4 text-secondary animate-pulse" />
          <span className="font-mono text-xs text-secondary tracking-wider animate-pulse">
            {loadingSteps[currentStep]?.text}
          </span>
        </div>

        {/* Progress bar container */}
        <div className="w-full max-w-sm mb-4">
          {/* Progress bar background */}
          <div className="relative h-1 bg-muted/50 rounded-full overflow-hidden">
            {/* Progress fill */}
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-primary to-secondary rounded-full transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
            {/* Glow effect */}
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-primary to-secondary rounded-full blur-sm opacity-50 transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
            {/* Shimmer */}
            <div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"
              style={{ backgroundSize: '200% 100%' }}
            />
          </div>
        </div>

        {/* Progress percentage */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="text-muted-foreground">LOADING</span>
          <span className="text-primary font-bold w-12 text-right">{progress}%</span>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-2 mt-8">
          {loadingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index <= currentStep 
                  ? 'bg-primary scale-100' 
                  : 'bg-muted/50 scale-75'
              }`}
            />
          ))}
        </div>

        {/* Security notice */}
        <div className="mt-12 flex items-center gap-2 text-[9px] text-muted-foreground/60 font-mono">
          <Lock className="w-3 h-3" />
          <span>SECURE CONNECTION ESTABLISHED • AES-256</span>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-primary/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-primary/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-primary/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-primary/30" />

      {/* Bottom system info */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[8px] font-mono text-muted-foreground/40 tracking-widest">
        ORBITEX SYSTEMS v1.0 • CLASSIFIED
      </div>
    </div>
  );
};

export default LoadingScreen;
