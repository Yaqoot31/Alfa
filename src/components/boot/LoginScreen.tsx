import { useState, useEffect } from 'react';
import { useOS } from '@/contexts/OSContext';
import type { UserProfile } from '@/types/os';
import { Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function LoginScreen() {
  const { dispatch } = useOS();
  const [username, setUsername] = useState('root');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [particles, setParticles] = useState<Array<{id: number; x: number; y: number; size: number; speed: number; opacity: number}>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 20 + 10,
      opacity: Math.random() * 0.5 + 0.1,
    }));
    setParticles(newParticles);
  }, []);

  const handleLogin = () => {
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }
    setError('');
    setLoading(true);
    
    // Immediate login for testing
    setTimeout(() => {
      const user: UserProfile = {
        username: username.trim(),
        displayName: username.trim() === 'root' ? 'Administrator' : username.trim(),
        avatar: '/wolf-logo.png',
        role: username.trim() === 'root' ? 'admin' : 'user',
        homeDirectory: `/home/${username.trim()}`,
      };
      dispatch({ type: 'LOGIN', payload: user });
    }, 100); // Small delay for UI feedback
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleLogin();
  };

  return (
    <div className="fixed inset-0 bg-[#0B0F19] z-[9998] flex items-center justify-center overflow-hidden">
      {/* Animated particle background */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute rounded-full bg-[#00F0FF] animate-pulse"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animationDuration: `${p.speed}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0B0F19]/80" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00F0FF]/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[128px]" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-sm mx-4 animate-slide-up">
        <div className="glass-panel-strong rounded-2xl p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <img 
              src="/wolf-logo.png" 
              alt="Alfa OS" 
              className="w-20 h-20 mb-4 animate-pulse-glow rounded-full"
            />
            <h1 className="text-2xl font-bold text-white tracking-tight">Alfa OS</h1>
            <p className="text-sm text-gray-400 mt-1">Linux Power, Anywhere.</p>
          </div>

          {/* Input Fields */}
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Username"
                className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]/50 focus:ring-1 focus:ring-[#00F0FF]/30 transition-all"
                autoFocus
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Password"
                className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 pl-10 pr-10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]/50 focus:ring-1 focus:ring-[#00F0FF]/30 transition-all"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-400 animate-fade-in">{error}</p>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-[#00F0FF] hover:bg-[#00D4E0] text-[#0B0F19] font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all hover:scale-[0.98] active:scale-[0.96] disabled:opacity-70"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-[#0B0F19]/30 border-t-[#0B0F19] rounded-full animate-spin" />
              ) : (
                <>
                  Login
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              Default: <span className="text-[#00F0FF]">root</span> / no password required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
