import { useState } from 'react';
import { useFileSystem, useWindowManager } from '@/contexts/OSContext';
import {
  FolderOpen, FileText, Plus, Trash2, Edit3, Search,
  Grid3X3, List, ArrowUp
} from 'lucide-react';

export default function FileManager() {
  const { getNodeById, getChildren, getPath, createDirectory, deleteNode, renameNode } = useFileSystem();
  const { openWindow } = useWindowManager();
  const [currentNodeId, setCurrentNodeId] = useState('root-user');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [contextMenu, setContextMenu] = useState<{ nodeId: string; x: number; y: number } | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [previewFile, setPreviewFile] = useState<string | null>(null);
  const [previewContent, setPreviewContent] = useState('');

  const currentNode = getNodeById(currentNodeId);
  const children = getChildren(currentNodeId);
  const pathStr = getPath(currentNodeId);

  const navigateUp = () => {
    if (currentNode?.parentId) {
      setCurrentNodeId(currentNode.parentId);
      setSelectedItems(new Set());
    }
  };

  const navigateTo = (nodeId: string) => {
    const node = getNodeById(nodeId);
    if (node?.type === 'directory') {
      setCurrentNodeId(nodeId);
      setSelectedItems(new Set());
    } else if (node?.type === 'file') {
      if (node.name.endsWith('.txt') || node.name.endsWith('.md') || node.name.endsWith('.js') || node.name.endsWith('.py') || node.name.endsWith('.html') || node.name.endsWith('.css') || node.name.endsWith('.json')) {
        setPreviewFile(node.id);
        setPreviewContent(node.content || '');
      }
    }
  };

  const handleDelete = (nodeId: string) => {
    deleteNode(nodeId);
    setSelectedItems(prev => {
      const next = new Set(prev);
      next.delete(nodeId);
      return next;
    });
    setContextMenu(null);
  };

  const handleRename = (nodeId: string) => {
    const node = getNodeById(nodeId);
    if (node) {
      setRenaming(nodeId);
      setRenameValue(node.name);
    }
    setContextMenu(null);
  };

  const submitRename = () => {
    if (renaming && renameValue.trim()) {
      renameNode(renaming, renameValue.trim());
    }
    setRenaming(null);
    setRenameValue('');
  };

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      createDirectory(newFolderName.trim(), currentNodeId);
    }
    setCreatingFolder(false);
    setNewFolderName('');
  };

  const filteredChildren = searchQuery.trim()
    ? children.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : children;

  const formatSize = (bytes?: number) => {
    if (!bytes) return '-';
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleDoubleClick = (nodeId: string) => {
    const node = getNodeById(nodeId);
    if (node?.type === 'file' && node.name.endsWith('.js')) {
      openWindow('code', { fileId: node.id });
    } else {
      navigateTo(nodeId);
    }
  };

  const sidebarItems = [
    { id: 'root-user', name: 'Home', icon: FolderOpen },
    { id: 'desktop', name: 'Desktop', icon: FileText },
    { id: 'documents', name: 'Documents', icon: FileText },
    { id: 'downloads', name: 'Downloads', icon: FileText },
    { id: 'projects', name: 'Projects', icon: FileText },
    { id: 'root', name: 'Computer', icon: FolderOpen },
  ];

  return (
    <div className="h-full flex bg-[#0B0F19]/60">
      {/* Sidebar */}
      <div className="w-48 border-r border-white/5 bg-white/[0.02] flex flex-col">
        <div className="p-3">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2 px-2">Places</p>
          <div className="space-y-0.5">
            {sidebarItems.map(item => {
              const Icon = item.icon;
              const isActive = currentNodeId === item.id || pathStr.includes(item.name.toLowerCase());
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                    isActive ? 'bg-[#00F0FF]/10 text-[#00F0FF]' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="h-10 border-b border-white/5 flex items-center px-3 gap-2 bg-white/[0.02]">
          <button
            onClick={navigateUp}
            disabled={!currentNode?.parentId}
            className="p-1.5 rounded-lg hover:bg-white/5 text-gray-300 disabled:opacity-30 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <div className="flex-1 flex items-center gap-1 text-xs text-gray-400 min-w-0">
            <span className="text-[#00F0FF] truncate">{pathStr || '/'}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="relative">
              <Search className="w-3 h-3 absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="bg-white/5 border border-white/10 rounded-lg pl-7 pr-2 py-1 text-xs text-white placeholder-gray-500 w-40 focus:outline-none focus:border-[#00F0FF]/30"
              />
            </div>
            <button
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="p-1.5 rounded-lg hover:bg-white/5 text-gray-300 transition-colors"
            >
              {viewMode === 'grid' ? <List className="w-3.5 h-3.5" /> : <Grid3X3 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setCreatingFolder(true)}
              className="p-1.5 rounded-lg hover:bg-white/5 text-gray-300 transition-colors"
              title="New Folder"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* File List */}
        <div className="flex-1 overflow-y-auto p-3 scrollbar-thin">
          {creatingFolder && (
            <div className="mb-2 flex items-center gap-2 p-2 bg-[#00F0FF]/5 rounded-lg border border-[#00F0FF]/20">
              <FolderOpen className="w-5 h-5 text-[#00F0FF]" />
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleCreateFolder(); if (e.key === 'Escape') { setCreatingFolder(false); setNewFolderName(''); }}}
                placeholder="Folder name"
                className="flex-1 bg-transparent text-xs text-white outline-none"
                autoFocus
              />
            </div>
          )}

          {filteredChildren.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-gray-500">
              <FolderOpen className="w-10 h-10 mb-2" />
              <p className="text-xs">This folder is empty</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-4 gap-2">
              {filteredChildren.map(node => (
                <div
                  key={node.id}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl cursor-pointer transition-all ${
                    selectedItems.has(node.id) ? 'bg-[#00F0FF]/10 ring-1 ring-[#00F0FF]/30' : 'hover:bg-white/5'
                  }`}
                  onClick={() => {
                    if (renaming !== node.id) {
                      setSelectedItems(new Set([node.id]));
                    }
                  }}
                  onDoubleClick={() => handleDoubleClick(node.id)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setContextMenu({ nodeId: node.id, x: e.clientX, y: e.clientY });
                  }}
                >
                  {node.type === 'directory' ? (
                    <FolderOpen className="w-10 h-10 text-[#00F0FF]" />
                  ) : (
                    <FileText className="w-10 h-10 text-gray-400" />
                  )}
                  {renaming === node.id ? (
                    <input
                      type="text"
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') submitRename(); if (e.key === 'Escape') setRenaming(null); }}
                      onBlur={submitRename}
                      className="w-full text-center bg-white/10 rounded px-1 text-xs text-white outline-none"
                      autoFocus
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <span className="text-[10px] text-gray-300 text-center truncate w-full">{node.name}</span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-0.5">
              {filteredChildren.map(node => (
                <div
                  key={node.id}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${
                    selectedItems.has(node.id) ? 'bg-[#00F0FF]/10' : 'hover:bg-white/5'
                  }`}
                  onClick={() => setSelectedItems(new Set([node.id]))}
                  onDoubleClick={() => handleDoubleClick(node.id)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setContextMenu({ nodeId: node.id, x: e.clientX, y: e.clientY });
                  }}
                >
                  {node.type === 'directory' ? (
                    <FolderOpen className="w-4 h-4 text-[#00F0FF] flex-shrink-0" />
                  ) : (
                    <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  )}
                  <span className="flex-1 text-xs text-gray-200 truncate">{node.name}</span>
                  <span className="text-[10px] text-gray-500 w-16 text-right">{formatSize(node.size)}</span>
                  <span className="text-[10px] text-gray-500 w-20 text-right">{formatDate(node.modifiedAt)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Status Bar */}
        <div className="h-7 border-t border-white/5 flex items-center px-3 text-[10px] text-gray-500 bg-white/[0.02]">
          <span>{filteredChildren.length} items</span>
          <span className="mx-2">|</span>
          <span>{children.filter(c => c.type === 'directory').length} folders</span>
          <span className="mx-2">|</span>
          <span>{children.filter(c => c.type === 'file').length} files</span>
        </div>
      </div>

      {/* Preview Panel */}
      {previewFile && (
        <div className="w-80 border-l border-white/5 bg-white/[0.02] flex flex-col">
          <div className="h-10 border-b border-white/5 flex items-center justify-between px-3">
            <span className="text-xs text-gray-300">Preview</span>
            <button
              onClick={() => setPreviewFile(null)}
              className="text-gray-500 hover:text-white text-xs"
            >
              Close
            </button>
          </div>
          <div className="flex-1 p-3 overflow-y-auto">
            <pre className="text-[11px] text-gray-300 whitespace-pre-wrap font-mono-os">{previewContent}</pre>
          </div>
        </div>
      )}

      {/* Context Menu */}
      {contextMenu && (
        <>
          <div className="fixed inset-0 z-[9990]" onClick={() => setContextMenu(null)} />
          <div 
            className="fixed z-[9991] glass-panel-strong rounded-lg py-1 min-w-[160px] animate-fade-in"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            <button
              onClick={() => {
                navigateTo(contextMenu.nodeId);
                setContextMenu(null);
              }}
              className="w-full text-left px-3 py-1.5 text-xs text-white hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Open
            </button>
            <button
              onClick={() => handleRename(contextMenu.nodeId)}
              className="w-full text-left px-3 py-1.5 text-xs text-white hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Rename
            </button>
            <div className="border-t border-white/10 my-1" />
            <button
              onClick={() => handleDelete(contextMenu.nodeId)}
              className="w-full text-left px-3 py-1.5 text-xs text-red-400 hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
