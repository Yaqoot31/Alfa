import { useState } from 'react';
import { useOS, useWindowManager } from '@/contexts/OSContext';
import {
  Terminal, FolderOpen, Code2, Globe, FileText, Table2,
  Settings, ShoppingBag, Bot, Activity, Trash2
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Terminal, FolderOpen, Code2, Globe, FileText, Table2,
  Settings, ShoppingBag, Bot, Activity, Trash2,
};

export default function Dock() {
  const { state } = useOS();
  const { windows, openWindow, restoreWindow } = useWindowManager();
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ appId: string; x: number; y: number } | null>(null);

  const dockPosition = state.settings.dockPosition || 'bottom';

  const dockApps = [
    { id: 'browser', name: 'Browser', icon: 'Globe' },
    { id: 'terminal', name: 'Terminal', icon: 'Terminal' },
    { id: 'filemanager', name: 'Files', icon: 'FolderOpen' },
    { id: 'settings', name: 'Settings', icon: 'Settings' },
    { id: 'calc', name: 'Calculator', icon: 'Table2' },
    { id: 'writer', name: 'Writer', icon: 'FileText' },
    { id: 'systemmonitor', name: 'Monitor', icon: 'Activity' },
    { id: 'appstore', name: 'App Store', icon: 'ShoppingBag' },
    { id: 'aiassistant', name: 'AI Assistant', icon: 'Bot' },
    { id: 'codestudio', name: 'Code Studio', icon: 'Code2' }
  ];

  const getDockClasses = () => {
    const baseClasses = "z-[9000]";
    const positionClasses = {
      bottom: "fixed bottom-4 left-1/2 -translate-x-1/2",
      top: "fixed top-4 left-1/2 -translate-x-1/2",
      left: "fixed left-4 top-1/2 -translate-y-1/2 flex-col",
      right: "fixed right-4 top-1/2 -translate-y-1/2 flex-col"
    };
    return `${baseClasses} ${positionClasses[dockPosition as keyof typeof positionClasses]}`;
  };

  const getDockInnerClasses = () => {
    const baseClasses = "glass-panel-strong rounded-2xl px-3 py-2 flex items-end gap-1";
    if (dockPosition === 'left' || dockPosition === 'right') {
      return `${baseClasses} flex-col items-center`;
    }
    return baseClasses;
  };

  const handleAppClick = (appId: string) => {
    const minimizedWindow = windows.find(w => w.appId === appId && w.isMinimized);
    if (minimizedWindow) {
      restoreWindow(minimizedWindow.id);
    } else {
      const openWindow_check = windows.find(w => w.appId === appId && !w.isMinimized);
      if (openWindow_check) {
        // Window already open, bring to front
      } else {
        openWindow(appId);
      }
    }
  };

  const getRunningIndicator = (appId: string) => {
    const appWindows = windows.filter(w => w.appId === appId);
    if (appWindows.length === 0) return null;
    const hasMinimized = appWindows.some(w => w.isMinimized);
    return { count: appWindows.length, hasMinimized };
  };

  return (
    <>
      <div className={getDockClasses()}>
        <div className={getDockInnerClasses()}>
          {dockApps.map((app) => {
            const IconComponent = iconMap[app.icon] || Terminal;
            const running = getRunningIndicator(app.id);
            const isHovered = hoveredApp === app.id;

            return (
              <div
                key={app.id}
                className={`relative flex flex-col items-center ${dockPosition === 'left' || dockPosition === 'right' ? 'flex-row' : ''}`}
                onMouseEnter={() => setHoveredApp(app.id)}
                onMouseLeave={() => setHoveredApp(null)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  setContextMenu({ appId: app.id, x: e.clientX, y: e.clientY });
                }}
              >
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#1a1f2e] rounded-lg text-xs text-white whitespace-nowrap z-50 animate-fade-in border border-white/10">
                    {app.name}
                  </div>
                )}

                {/* App Icon */}
                <button
                  onClick={() => handleAppClick(app.id)}
                  className={`relative w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${
                    isHovered ? 'scale-110 bg-[#00F0FF]/10' : 'bg-white/5'
                  } ${running ? 'after:absolute after:bottom-0.5 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-[#00F0FF] after:rounded-full' : ''}`}
                  title={app.name}
                >
                  <IconComponent className={`w-5 h-5 transition-colors ${
                    isHovered ? 'text-[#00F0FF]' : 'text-gray-300'
                  }`} />
                </button>
              </div>
            );
          })}

          {/* Divider */}
          <div className="w-px h-8 bg-white/10 mx-1 self-center" />

          {/* Trash */}
          <div
            className="relative flex flex-col items-center"
            onMouseEnter={() => setHoveredApp('trash')}
            onMouseLeave={() => setHoveredApp(null)}
          >
            {hoveredApp === 'trash' && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#1a1f2e] rounded-lg text-xs text-white whitespace-nowrap z-50 animate-fade-in border border-white/10">
                Trash
              </div>
            )}
            <button className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 transition-all" title="Trash">
              <Trash2 className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <>
          <div className="fixed inset-0 z-[9990]" onClick={() => setContextMenu(null)} />
          <div 
            className="fixed z-[9991] glass-panel-strong rounded-lg py-1 min-w-[160px] animate-fade-in"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            <button 
              onClick={() => { openWindow(contextMenu.appId); setContextMenu(null); }}
              className="w-full text-left px-3 py-1.5 text-xs text-white hover:bg-white/5 transition-colors"
            >
              Open
            </button>
            <button 
              onClick={() => setContextMenu(null)}
              className="w-full text-left px-3 py-1.5 text-xs text-gray-400 hover:bg-white/5 transition-colors"
            >
              Options
            </button>
            <div className="border-t border-white/10 my-1" />
            <button 
              onClick={() => setContextMenu(null)}
              className="w-full text-left px-3 py-1.5 text-xs text-gray-400 hover:bg-white/5 transition-colors"
            >
              Remove from Dock
            </button>
          </div>
        </>
      )}
    </>
  );
}
