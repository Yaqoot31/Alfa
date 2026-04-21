import { Shield, Lock, Key, Fingerprint, Eye, Server, CheckCircle, AlertTriangle } from 'lucide-react';

const securityFeatures = [
  {
    icon: Server,
    title: 'Cold Storage',
    description: '95% of funds stored in offline hardware wallets, isolated from internet-connected systems.',
    stat: '95%',
    statLabel: 'Cold Storage',
  },
  {
    icon: Key,
    title: 'Multi-Signature',
    description: 'Every withdrawal requires multiple signatures and email verification for added security.',
    stat: 'Multi-Sig',
    statLabel: 'Required',
  },
  {
    icon: Fingerprint,
    title: 'Biometric Auth',
    description: 'Face ID and Touch ID support on mobile apps for seamless secure access.',
    stat: 'Face ID',
    statLabel: 'Touch ID',
  },
  {
    icon: Lock,
    title: '2FA Protection',
    description: 'Two-factor authentication using TOTP (Google Authenticator) for all sensitive operations.',
    stat: 'TOTP',
    statLabel: '2FA',
  },
];

const certifications = [
  { name: 'ISO 27001', description: 'Information Security Management' },
  { name: 'JFSA', description: 'Japan Financial Services Agency' },
  { name: 'FinCEN', description: 'US Financial Crimes Enforcement' },
  { name: 'CSSF', description: 'EU Luxembourg Financial Authority' },
];

export function Security() {
  return (
    <section id="security" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-muted-foreground">Security First</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Your Assets,{' '}
            <span className="text-gradient-green">Fully Protected</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Industry-leading security measures to keep your digital assets safe. 
            Multi-layered protection with institutional-grade infrastructure.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative glass rounded-3xl overflow-hidden border border-white/10">
              <img
                src="/wallet-security.jpg"
                alt="Security Infrastructure"
                className="w-full h-auto"
              />
              
              {/* Overlay Stats */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-3">
                <div className="glass rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-medium">Encrypted</span>
                  </div>
                  <div className="text-lg font-bold">AES-256</div>
                </div>
                <div className="glass rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Eye className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-medium">Monitoring</span>
                  </div>
                  <div className="text-lg font-bold">24/7</div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 glass rounded-xl p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium">Security Score</div>
                  <div className="text-2xl font-bold text-emerald-400">A+</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Features */}
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {securityFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="glass rounded-xl p-6 hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-emerald-400">{feature.stat}</div>
                      <div className="text-xs text-muted-foreground">{feature.statLabel}</div>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-medium">Regulatory Compliance</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="text-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="text-lg font-bold text-cyan-400 mb-1">{cert.name}</div>
                    <div className="text-[10px] text-muted-foreground leading-tight">{cert.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Security Banner */}
        <div className="mt-16 glass rounded-2xl p-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <Lock className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-left">
                <div className="text-sm text-muted-foreground">Funds Protected</div>
                <div className="text-xl font-bold">$250B+</div>
              </div>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-left">
                <div className="text-sm text-muted-foreground">Security Incidents</div>
                <div className="text-xl font-bold text-emerald-400">Zero</div>
              </div>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Eye className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-left">
                <div className="text-sm text-muted-foreground">Monitoring</div>
                <div className="text-xl font-bold">24/7/365</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
