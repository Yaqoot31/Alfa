import { useState } from 'react';
import { useOS, useFileSystem } from '@/contexts/OSContext';
import Taskbar from './Taskbar';
import Dock from './Dock';
import WindowFrame from '../window/WindowFrame';
import {
  FolderOpen, FileText, RefreshCw
} from 'lucide-react';
import type { WindowState } from '@/types/os';

export default function DesktopShell() {
  const { state } = useOS();
  const { createFile, createDirectory } = useFileSystem();
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const handleCreateFolder = () => {
    const desktopNode = state.fileSystem.find(n => n.name === 'Desktop' && n.type === 'directory');
    if (desktopNode) {
      const name = `New Folder ${Date.now()}`;
      createDirectory(name, desktopNode.id);
    }
    setContextMenu(null);
  };

  const handleCreateFile = () => {
    const desktopNode = state.fileSystem.find(n => n.name === 'Desktop' && n.type === 'directory');
    if (desktopNode) {
      const name = `New File ${Date.now()}.txt`;
      createFile(name, desktopNode.id, '');
    }
    setContextMenu(null);
  };

  const desktopFiles = state.fileSystem.filter(n => {
    const desktopNode = state.fileSystem.find(d => d.name === 'Desktop' && d.type === 'directory');
    return desktopNode && n.parentId === desktopNode.id && n.type === 'file';
  });

  return (
    <div 
      className={`fixed inset-0 bg-cover bg-center bg-no-repeat ${state.settings.transparencyEffects ? 'backdrop-blur-sm' : ''}`}
      style={{ backgroundImage: `url(${state.settings.wallpaper})` }}
      onContextMenu={(e) => { e.preventDefault(); setContextMenu({ x: e.clientX, y: e.clientY }); }}
      onClick={() => setContextMenu(null)}
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Desktop Icons */}
      <div className="absolute top-10 left-2 p-2 flex flex-col gap-1 z-[100]">
        {desktopFiles.map(file => (
          <div 
            key={file.id}
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer w-20"
          >
            <FileText className="w-8 h-8 text-[#00F0FF]" />
            <span className="text-[10px] text-white text-center leading-tight truncate w-full">{file.name}</span>
          </div>
        ))}
        {desktopFiles.length === 0 && (
          <div className="flex flex-col items-center gap-1 p-2 rounded-lg opacity-50">
            <FolderOpen className="w-8 h-8 text-gray-400" />
            <span className="text-[10px] text-gray-400 text-center">Desktop</span>
          </div>
        )}
      </div>

      {/* Taskbar */}
      <Taskbar />

      {/* Dock */}
      <Dock />

      {/* Windows */}
      {state.windows.map((window: WindowState) => (
        !window.isMinimized && (
          <WindowFrame key={window.id} window={window} />
        )
      ))}

      {/* Desktop Context Menu */}
      {contextMenu && (
        <>
          <div className="fixed inset-0 z-[9990]" onClick={() => setContextMenu(null)} />
          <div 
            className="fixed z-[9991] glass-panel-strong rounded-lg py-1 min-w-[180px] animate-fade-in"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            <button 
              onClick={handleCreateFolder}
              className="w-full text-left px-3 py-1.5 text-xs text-white hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              New Folder
            </button>
            <button 
              onClick={handleCreateFile}
              className="w-full text-left px-3 py-1.5 text-xs text-white hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5" />
              New Document
            </button>
            <div className="border-t border-white/10 my-1" />
            <button 
              onClick={() => setContextMenu(null)}
              className="w-full text-left px-3 py-1.5 text-xs text-gray-300 hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </button>
            <button 
              onClick={() => { setContextMenu(null); }}
              className="w-full text-left px-3 py-1.5 text-xs text-gray-300 hover:bg-white/5 transition-colors"
            >
              Change Background
            </button>
          </div>
        </>
      )}
    </div>
  );
}
