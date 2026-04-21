import { Smartphone, Star, Bell, Fingerprint, QrCode, Moon, Wifi } from 'lucide-react';
import { Button } from '@/components/ui/button';

const mobileFeatures = [
  {
    icon: Fingerprint,
    title: 'Biometric Login',
    description: 'Face ID and Touch ID for instant, secure access.',
  },
  {
    icon: Bell,
    title: 'Price Alerts',
    description: 'Get notified when prices hit your targets.',
  },
  {
    icon: QrCode,
    title: 'QR Scanner',
    description: 'Quick deposits and transfers with QR codes.',
  },
  {
    icon: Moon,
    title: 'Dark Mode',
    description: 'Easy on the eyes with system-wide dark theme.',
  },
  {
    icon: Wifi,
    title: 'Offline Mode',
    description: 'View portfolio even without internet connection.',
  },
  {
    icon: Star,
    title: 'TradingView Charts',
    description: 'Professional charts with technical indicators.',
  },
];

const appStats = [
  { label: 'App Store Rating', value: '4.4★', subtext: 'iOS' },
  { label: 'Play Store Rating', value: '4.1★', subtext: 'Android' },
  { label: 'Downloads', value: '1M+', subtext: 'Worldwide' },
  { label: 'Active Users', value: '500K+', subtext: 'Monthly' },
];

export function MobileApp() {
  return (
    <section id="mobile" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Smartphone className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Mobile Apps</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Trade on the{' '}
            <span className="text-gradient">Go</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Full-featured mobile trading experience with biometric security, 
            real-time alerts, and professional charts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Phone Mockup */}
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-full blur-3xl scale-75" />
              
              {/* Phone Image */}
              <div className="relative">
                <img
                  src="/mobile-app.jpg"
                  alt="BitFlyer Mobile App"
                  className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"
                />
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -left-4 glass rounded-xl p-3 animate-float">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                      <Fingerprint className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-medium">Biometric</div>
                      <div className="text-[10px] text-muted-foreground">Enabled</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-4 glass rounded-xl p-3 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
                      <Bell className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-medium">Alerts</div>
                      <div className="text-[10px] text-muted-foreground">Active</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            {/* App Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {appStats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass rounded-xl p-4 text-center"
                >
                  <div className="text-xl font-bold text-purple-400">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                  <div className="text-[10px] text-muted-foreground">{stat.subtext}</div>
                </div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {mobileFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-3 p-4 rounded-xl glass hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="flex-1 bg-white text-black hover:bg-gray-100"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                App Store
              </Button>
              <Button
                size="lg"
                className="flex-1 bg-white text-black hover:bg-gray-100"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                Google Play
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
