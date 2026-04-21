import { useState, useRef, useCallback, useEffect } from 'react';
import type { WindowState } from '@/types/os';
import { useWindowManager, useOS } from '@/contexts/OSContext';
import {
  Terminal, FolderOpen, Code2, Globe, FileText, Table2,
  Settings, ShoppingBag, Bot, Activity
} from 'lucide-react';
import TerminalApp from '@/apps/Terminal';
import FileManager from '@/apps/FileManager';
import CodeStudio from '@/apps/CodeStudio';
import Browser from '@/apps/Browser';
import Writer from '@/apps/Writer';
import Calc from '@/apps/Calc';
import SettingsApp from '@/apps/Settings';
import AppStore from '@/apps/AppStore';
import AIAssistant from '@/apps/AIAssistant';
import SystemMonitor from '@/apps/SystemMonitor';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Terminal, FolderOpen, Code2, Globe, FileText, Table2,
  Settings, ShoppingBag, Bot, Activity,
};

const appComponents: Record<string, React.ComponentType<{ windowId: string }>> = {
  terminal: TerminalApp,
  files: FileManager,
  code: CodeStudio,
  browser: Browser,
  writer: Writer,
  calc: Calc,
  settings: SettingsApp,
  store: AppStore,
  ai: AIAssistant,
  monitor: SystemMonitor,
};

interface WindowFrameProps {
  window: WindowState;
}

export default function WindowFrame({ window: win }: WindowFrameProps) {
  const { state } = useOS();
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, moveWindow } = useWindowManager();
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const frameRef = useRef<HTMLDivElement>(null);

  const app = state.apps.find(a => a.id === win.appId);
  const IconComponent = app ? iconMap[app.icon] : null;
  const AppComponent = appComponents[win.appId];

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.window-control')) return;
    focusWindow(win.id);
  }, [focusWindow, win.id]);

  const handleTitleBarMouseDown = useCallback((e: React.MouseEvent) => {
    if (win.isMaximized) return;
    if ((e.target as HTMLElement).closest('.window-control')) return;
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - win.x,
      y: e.clientY - win.y,
    });
  }, [win.x, win.y, win.isMaximized]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = Math.max(0, Math.min(e.clientX - dragOffset.x, window.innerWidth - 200));
        const newY = Math.max(32, Math.min(e.clientY - dragOffset.y, window.innerHeight - 100));
        moveWindow(win.id, newX, newY);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset, moveWindow, win.id]);

  const windowStyle = win.isMaximized ? {
    left: 0,
    top: 32,
    width: '100%',
    height: 'calc(100vh - 32px)',
  } : {
    left: win.x,
    top: win.y,
    width: win.width,
    height: win.height,
  };

  return (
    <div
      ref={frameRef}
      className={`fixed glass-window rounded-xl overflow-hidden flex flex-col ${
        win.isFocused ? 'ring-1 ring-[#00F0FF]/20 shadow-[0_0_30px_rgba(0,240,255,0.05)]' : 'opacity-90'
      } ${isDragging ? 'cursor-grabbing' : ''}`}
      style={{
        ...windowStyle,
        zIndex: win.zIndex,
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Title Bar */}
      <div 
        className="h-9 flex items-center px-3 bg-white/5 border-b border-white/5 cursor-grab active:cursor-grabbing select-none shrink-0"
        onMouseDown={handleTitleBarMouseDown}
        onDoubleClick={() => maximizeWindow(win.id)}
      >
        {/* Traffic Lights */}
        <div className="flex items-center gap-1.5 window-control">
          <button
            onClick={() => closeWindow(win.id)}
            className="w-3 h-3 rounded-full bg-[#FF5F57] hover:brightness-110 transition-all flex items-center justify-center group"
          >
            <span className="text-[7px] text-black/70 opacity-0 group-hover:opacity-100 font-bold leading-none">x</span>
          </button>
          <button
            onClick={() => minimizeWindow(win.id)}
            className="w-3 h-3 rounded-full bg-[#FEBC2E] hover:brightness-110 transition-all flex items-center justify-center group"
          >
            <span className="text-[7px] text-black/70 opacity-0 group-hover:opacity-100 font-bold leading-none">-</span>
          </button>
          <button
            onClick={() => maximizeWindow(win.id)}
            className="w-3 h-3 rounded-full bg-[#28C840] hover:brightness-110 transition-all flex items-center justify-center group"
          >
            <span className="text-[7px] text-black/70 opacity-0 group-hover:opacity-100 font-bold leading-none">+</span>
          </button>
        </div>

        {/* Window Title */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5 pointer-events-none">
          {IconComponent && <IconComponent className="w-3.5 h-3.5 text-[#00F0FF]" />}
          <span className="text-xs text-gray-200 font-medium">{win.title}</span>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-hidden bg-[#0B0F19]/60">
        {AppComponent ? <AppComponent windowId={win.id} /> : (
          <div className="flex items-center justify-center h-full text-gray-400 text-sm">
            Application not implemented
          </div>
        )}
      </div>
    </div>
  );
}
