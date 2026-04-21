import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, TrendingUp, Shield, Zap, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
      return () => hero.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const stats = [
    { icon: TrendingUp, label: 'Trading Volume', value: '$250B+' },
    { icon: Shield, label: 'Security', value: 'ISO 27001' },
    { icon: Zap, label: 'TPS', value: '100K+' },
    { icon: Globe, label: 'Markets', value: '3 Regions' },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid" />
      
      {/* Animated Gradient Orbs */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[120px] transition-all duration-700 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.5) 0%, transparent 70%)',
          left: `${mousePosition.x * 30}%`,
          top: `${mousePosition.y * 30}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-15 blur-[100px] transition-all duration-700 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)',
          right: `${(1 - mousePosition.x) * 20}%`,
          bottom: `${(1 - mousePosition.y) * 20}%`,
          transform: 'translate(50%, 50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-muted-foreground">Open Phase IDEA - Prototype</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 animate-slide-up">
              <span className="block">Next-Gen</span>
              <span className="text-gradient">Crypto Exchange</span>
              <span className="block">Platform</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Experience the future of digital asset trading with our high-performance 
              engine, institutional-grade security, and seamless user experience. 
              Built for traders, by traders.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white border-0 group"
              >
                Start Trading
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="group"
              >
                <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="glass rounded-xl p-4 text-center hover:bg-white/10 transition-colors"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <stat.icon className="w-5 h-5 mx-auto mb-2 text-cyan-400" />
                  <div className="text-xl font-bold">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-3xl" />
              
              {/* Main Image */}
              <div className="relative glass rounded-3xl overflow-hidden border border-white/10">
                <img
                  src="/hero-trading.jpg"
                  alt="BitFlyer Trading Platform"
                  className="w-full h-auto"
                />
                
                {/* Overlay Badge */}
                <div className="absolute top-4 left-4 glass rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-medium">Live Trading</span>
                  </div>
                </div>

                {/* Price Badge */}
                <div className="absolute bottom-4 right-4 glass rounded-xl p-4">
                  <div className="text-xs text-muted-foreground mb-1">BTC/JPY</div>
                  <div className="text-2xl font-bold text-emerald-400">¥9,850,500</div>
                  <div className="text-xs text-emerald-400">+2.34%</div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 glass rounded-xl p-3 animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-yellow-500 flex items-center justify-center text-xs font-bold">₿</div>
                  <div>
                    <div className="text-xs font-medium">Bitcoin</div>
                    <div className="text-xs text-emerald-400">+5.2%</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 glass rounded-xl p-3 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-xs font-bold">Ξ</div>
                  <div>
                    <div className="text-xs font-medium">Ethereum</div>
                    <div className="text-xs text-emerald-400">+3.8%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
