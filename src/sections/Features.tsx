import { useState } from 'react';
import { 
  Zap, 
  Shield, 
  Code2, 
  Smartphone, 
  BarChart3, 
  Lock,
  Globe,
  Cpu,
  Wallet,
  LineChart,
  Users,
  Bell
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'High-Performance Trading Engine',
    description: 'Process 100,000+ transactions per second with sub-millisecond order matching latency.',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    icon: Shield,
    title: 'Institutional-Grade Security',
    description: 'ISO 27001 certified with 95% cold storage, multi-signature wallets, and 2FA protection.',
    color: 'from-emerald-400 to-cyan-400',
  },
  {
    icon: Code2,
    title: 'REST & WebSocket APIs',
    description: 'Full-featured APIs for algorithmic trading with real-time market data streaming.',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Trading Apps',
    description: 'Native iOS and Android apps with biometric authentication and push notifications.',
    color: 'from-orange-400 to-red-500',
  },
  {
    icon: BarChart3,
    title: 'Advanced Charting',
    description: 'TradingView integration with technical indicators, drawing tools, and multiple timeframes.',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    icon: Lock,
    title: 'KYC & Compliance',
    description: 'Automated identity verification with Jumio integration and regulatory compliance.',
    color: 'from-violet-400 to-purple-500',
  },
  {
    icon: Globe,
    title: 'Multi-Region Support',
    description: 'Licensed operations in Japan (JFSA), USA (FinCEN), and European Union (CSSF).',
    color: 'from-teal-400 to-emerald-500',
  },
  {
    icon: Cpu,
    title: 'Lightning FX Trading',
    description: 'Real-time margin trading with up to 2x leverage and advanced order types.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: Wallet,
    title: 'Secure Wallet System',
    description: 'HD wallet architecture with automated deposit monitoring and multi-sig withdrawals.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: LineChart,
    title: 'Portfolio Analytics',
    description: 'Real-time P&L tracking, performance metrics, and comprehensive trading history.',
    color: 'from-pink-400 to-rose-500',
  },
  {
    icon: Users,
    title: 'Admin Portal',
    description: 'Complete user management, KYC review, transaction monitoring, and revenue dashboards.',
    color: 'from-indigo-400 to-blue-500',
  },
  {
    icon: Bell,
    title: 'Price Alerts',
    description: 'Customizable notifications for price movements, order fills, and market events.',
    color: 'from-red-400 to-pink-500',
  },
];

export function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid-white opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-muted-foreground">Platform Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need to{' '}
            <span className="text-gradient">Trade with Confidence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive suite of tools and features designed for both retail 
            and institutional traders. Built on cutting-edge technology.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`relative glass rounded-2xl p-6 h-full transition-all duration-300 ${
                  hoveredIndex === index
                    ? 'bg-white/10 scale-[1.02]'
                    : 'hover:bg-white/5'
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Glow */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10 blur-xl`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Supported Assets', value: '20+' },
            { label: 'Trading Pairs', value: '50+' },
            { label: 'API Endpoints', value: '100+' },
            { label: 'Uptime SLA', value: '99.97%' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
