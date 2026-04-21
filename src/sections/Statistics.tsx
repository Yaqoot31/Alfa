import { useEffect, useState, useRef } from 'react';
import { TrendingUp, Users, Activity, DollarSign, Target, Clock, Award, Zap } from 'lucide-react';

interface StatProps {
  icon: React.ElementType;
  value: string;
  label: string;
  suffix?: string;
  prefix?: string;
  delay?: number;
}

function AnimatedStat({ icon: Icon, value, label, suffix = '', prefix = '', delay = 0 }: StatProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  const isDecimal = value.includes('.');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(current);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isVisible, numericValue, delay]);

  const displayValue = isDecimal 
    ? count.toFixed(2) 
    : Math.floor(count).toLocaleString();

  return (
    <div ref={ref} className="glass rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">
        {prefix}{displayValue}{suffix}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

const mainStats = [
  { icon: DollarSign, value: '250', label: 'Billion USD Volume', suffix: 'B+', prefix: '$' },
  { icon: Users, value: '3', label: 'Million Users', suffix: 'M+' },
  { icon: Activity, value: '100000', label: 'Transactions/sec', suffix: '+' },
  { icon: TrendingUp, value: '99.97', label: 'Platform Uptime', suffix: '%' },
];

const kpiStats = [
  { icon: Zap, value: '0.8', label: 'Order Latency (ms)', suffix: 'ms' },
  { icon: Target, value: '98.7', label: 'Test Pass Rate', suffix: '%' },
  { icon: Clock, value: '14', label: 'Months Delivery', suffix: '' },
  { icon: Award, value: '4.4', label: 'App Store Rating', suffix: '★' },
];

export function Statistics() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-muted-foreground">Platform Metrics</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Proven{' '}
            <span className="text-gradient">Performance</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Built to handle institutional-scale trading with exceptional reliability 
            and speed. Our numbers speak for themselves.
          </p>
        </div>

        {/* Main Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {mainStats.map((stat, index) => (
            <AnimatedStat
              key={stat.label}
              {...stat}
              delay={index * 100}
            />
          ))}
        </div>

        {/* KPI Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiStats.map((stat, index) => (
            <AnimatedStat
              key={stat.label}
              {...stat}
              delay={(index + 4) * 100}
            />
          ))}
        </div>

        {/* Performance Banner */}
        <div className="mt-16 glass rounded-2xl p-8">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-emerald-400 mb-2">28</div>
              <div className="text-sm text-muted-foreground">Development Sprints</div>
              <div className="text-xs text-muted-foreground mt-1">2-week cycles</div>
            </div>
            <div className="sm:border-x border-white/10">
              <div className="text-4xl font-bold text-cyan-400 mb-2">10,300+</div>
              <div className="text-sm text-muted-foreground">Test Cases</div>
              <div className="text-xs text-muted-foreground mt-1">Executed & Passed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">87</div>
              <div className="text-sm text-muted-foreground">Features Delivered</div>
              <div className="text-xs text-muted-foreground mt-1">Across all portals</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
