import { useState } from 'react';
import { Sparkles, X, Info } from 'lucide-react';

export function PrototypeBadge() {
  const [isVisible, setIsVisible] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {showDetails && (
        <div className="glass rounded-xl p-4 max-w-sm animate-scale-in mb-2">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-sm mb-1">Open Phase IDEA</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This is a prototype showcasing the BitFlyer cryptocurrency exchange platform concept. 
                Features include trading engine, wallet system, REST API, WebSocket feeds, 
                mobile apps, and admin portal. The actual platform is more comprehensive 
                with additional capabilities.
              </p>
            </div>
          </div>
        </div>
      )}
      
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="glass rounded-full px-4 py-2 flex items-center gap-2 hover:bg-white/10 transition-all group glow-blue"
      >
        <Sparkles className="w-4 h-4 text-cyan-400 group-hover:animate-pulse" />
        <span className="text-sm font-medium">Prototype - Open Phase IDEA</span>
        <div 
          onClick={(e) => {
            e.stopPropagation();
            setIsVisible(false);
          }}
          className="ml-2 p-1 hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-3 h-3" />
        </div>
      </button>
    </div>
  );
}
