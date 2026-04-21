import { CheckCircle2, Circle, Clock, Rocket, Target, Sparkles } from 'lucide-react';

interface RoadmapItem {
  phase: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  items: string[];
}

const roadmapData: RoadmapItem[] = [
  {
    phase: 'Phase 1',
    title: 'Foundation',
    description: 'Core platform infrastructure and basic trading functionality',
    status: 'completed',
    items: [
      'Trading Engine Development',
      'Order Matching System',
      'User Authentication',
      'Basic Wallet Integration',
      'REST API v1',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Enhancement',
    description: 'Advanced features and mobile application development',
    status: 'completed',
    items: [
      'WebSocket Real-Time Feed',
      'Mobile Apps (iOS & Android)',
      'Advanced Charting',
      'Price Alerts System',
      'Biometric Authentication',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Scale',
    description: 'Performance optimization and institutional features',
    status: 'completed',
    items: [
      'Lightning FX Trading',
      'Margin Trading',
      'API Rate Limiting',
      'Enhanced Security',
      'Admin Portal',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Expansion',
    description: 'Multi-region support and compliance certification',
    status: 'in-progress',
    items: [
      'JFSA License (Japan)',
      'FinCEN Registration (USA)',
      'EU CSSF Authorization',
      'KYC Integration',
      'Compliance Reporting',
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Innovation',
    description: 'Future features and platform evolution',
    status: 'upcoming',
    items: [
      'DeFi Integration',
      'NFT Marketplace',
      'Staking Services',
      'Institutional API',
      'AI Trading Signals',
    ],
  },
];

function StatusIcon({ status }: { status: string }) {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="w-6 h-6 text-emerald-400" />;
    case 'in-progress':
      return <Clock className="w-6 h-6 text-cyan-400" />;
    default:
      return <Circle className="w-6 h-6 text-muted-foreground" />;
  }
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    completed: 'bg-emerald-500/20 text-emerald-400',
    'in-progress': 'bg-cyan-500/20 text-cyan-400',
    upcoming: 'bg-muted text-muted-foreground',
  };

  const labels = {
    completed: 'Completed',
    'in-progress': 'In Progress',
    upcoming: 'Upcoming',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
      {labels[status as keyof typeof labels]}
    </span>
  );
}

export function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Rocket className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Development Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Our Journey &{' '}
            <span className="text-gradient">Future Plans</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From concept to production, and beyond. See how we have built 
            BitFlyer and what is coming next.
          </p>
        </div>

        {/* Roadmap */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500 via-cyan-500 to-purple-500 sm:-translate-x-1/2" />

          {/* Roadmap Items */}
          <div className="space-y-12">
            {roadmapData.map((item, index) => (
              <div
                key={item.phase}
                className={`relative flex flex-col sm:flex-row gap-8 ${
                  index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-cyan-500 sm:-translate-x-1/2 z-10" />

                {/* Content */}
                <div className={`sm:w-1/2 pl-12 sm:pl-0 ${
                  index % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12'
                }`}>
                  <div className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors">
                    <div className={`flex items-center gap-3 mb-3 ${
                      index % 2 === 0 ? 'sm:flex-row-reverse' : ''
                    }`}>
                      <StatusIcon status={item.status} />
                      <span className="text-sm font-medium text-cyan-400">{item.phase}</span>
                      <StatusBadge status={item.status} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <ul className={`space-y-2 ${
                      index % 2 === 0 ? 'sm:text-right' : ''
                    }`}>
                      {item.items.map((listItem) => (
                        <li
                          key={listItem}
                          className={`flex items-center gap-2 text-sm ${
                            index % 2 === 0 ? 'sm:flex-row-reverse' : ''
                          }`}
                        >
                          <Sparkles className="w-3 h-3 text-cyan-400" />
                          <span>{listItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty Space for Other Side */}
                <div className="hidden sm:block sm:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <Target className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Open Phase IDEA</h3>
            <p className="text-muted-foreground mb-6">
              This is a prototype showcasing the BitFlyer platform concept. 
              The actual application includes many more features and capabilities 
              beyond what is demonstrated here.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Prototype Demo</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Feature Showcase</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Design Concept</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
