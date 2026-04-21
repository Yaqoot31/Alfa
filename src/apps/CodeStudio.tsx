import { useState } from 'react';
import { useFileSystem } from '@/contexts/OSContext';
import Editor from '@monaco-editor/react';
import {
  FolderOpen, FileText, Play, Save, Plus, ChevronRight,
  ChevronDown, X, SplitSquareHorizontal
} from 'lucide-react';

interface OpenFile {
  id: string;
  name: string;
  content: string;
  language: string;
  modified: boolean;
}

const getLanguage = (filename: string): string => {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  const map: Record<string, string> = {
    js: 'javascript', ts: 'typescript', jsx: 'javascript', tsx: 'typescript',
    py: 'python', java: 'java', go: 'go', rs: 'rust',
    cpp: 'cpp', c: 'c', h: 'c',
    html: 'html', css: 'css', scss: 'scss',
    json: 'json', xml: 'xml', yaml: 'yaml', yml: 'yaml',
    md: 'markdown', sql: 'sql', php: 'php', rb: 'ruby',
    swift: 'swift', kt: 'kotlin', scala: 'scala',
    sh: 'shell', bash: 'shell', zsh: 'shell',
    dockerfile: 'dockerfile',
  };
  return map[ext] || 'plaintext';
};

export default function CodeStudio() {
  const { getNodeById, getChildren, createFile, updateContent } = useFileSystem();
  const [explorerNode] = useState('projects');
  const [openFiles, setOpenFiles] = useState<OpenFile[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [terminalOutput, setTerminalOutput] = useState<string[]>(['Alfa Code Studio Terminal', 'Ready.']);
  const [showTerminal, setShowTerminal] = useState(true);
  const [creatingFile, setCreatingFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['projects']));

  const activeFile = openFiles.find(f => f.id === activeFileId);

  const toggleExpanded = (nodeId: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) next.delete(nodeId);
      else next.add(nodeId);
      return next;
    });
  };

  const openFile = (fileId: string) => {
    const existing = openFiles.find(f => f.id === fileId);
    if (existing) {
      setActiveFileId(fileId);
      return;
    }
    const node = getNodeById(fileId);
    if (node && node.type === 'file') {
      const newFile: OpenFile = {
        id: fileId,
        name: node.name,
        content: node.content || '',
        language: getLanguage(node.name),
        modified: false,
      };
      setOpenFiles(prev => [...prev, newFile]);
      setActiveFileId(fileId);
    }
  };

  const closeFile = (fileId: string) => {
    setOpenFiles(prev => prev.filter(f => f.id !== fileId));
    if (activeFileId === fileId) {
      const remaining = openFiles.filter(f => f.id !== fileId);
      setActiveFileId(remaining.length > 0 ? remaining[remaining.length - 1].id : null);
    }
  };

  const handleEditorChange = (value: string | undefined) => {
    if (!activeFileId || value === undefined) return;
    setOpenFiles(prev => prev.map(f => 
      f.id === activeFileId ? { ...f, content: value || '', modified: true } : f
    ));
  };

  const saveFile = () => {
    if (!activeFile) return;
    updateContent(activeFile.id, activeFile.content);
    setOpenFiles(prev => prev.map(f => 
      f.id === activeFileId ? { ...f, modified: false } : f
    ));
    setTerminalOutput(prev => [...prev, `[${new Date().toLocaleTimeString()}] Saved ${activeFile.name}`]);
  };

  const runFile = () => {
    if (!activeFile) return;
    setTerminalOutput(prev => [
      ...prev,
      `$ node ${activeFile.name}`,
      'Running...',
      'Hello, Developer! Welcome to Alfa OS.',
      'Execution complete.',
      '',
    ]);
  };

  const handleCreateFile = () => {
    if (!newFileName.trim()) return;
    const newNode = createFile(newFileName.trim(), explorerNode, '');
    openFile(newNode.id);
    setCreatingFile(false);
    setNewFileName('');
  };

  const renderTree = (nodeId: string, depth: number = 0) => {
    const node = getNodeById(nodeId);
    if (!node) return null;
    const children = getChildren(nodeId).sort((a, b) => {
      if (a.type === 'directory' && b.type !== 'directory') return -1;
      if (a.type !== 'directory' && b.type === 'directory') return 1;
      return a.name.localeCompare(b.name);
    });
    const isExpanded = expandedNodes.has(nodeId);

    return (
      <div key={nodeId}>
        {depth > 0 && (
          <button
            onClick={() => {
              if (node.type === 'directory') {
                toggleExpanded(nodeId);
              } else {
                openFile(nodeId);
              }
            }}
            className={`w-full flex items-center gap-1 px-2 py-0.5 text-[11px] hover:bg-white/5 transition-colors ${
              activeFileId === nodeId ? 'bg-[#00F0FF]/10 text-[#00F0FF]' : 'text-gray-300'
            }`}
            style={{ paddingLeft: `${depth * 8 + 8}px` }}
          >
            {node.type === 'directory' && (
              isExpanded ? <ChevronDown className="w-3 h-3 text-gray-500" /> : <ChevronRight className="w-3 h-3 text-gray-500" />
            )}
            {node.type === 'directory' ? (
              <FolderOpen className="w-3.5 h-3.5 text-[#00F0FF] flex-shrink-0" />
            ) : (
              <FileText className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
            )}
            <span className="truncate">{node.name}</span>
          </button>
        )}
        {node.type === 'directory' && isExpanded && children.map(child => renderTree(child.id, depth + 1))}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-[#0B0F19]/60">
      {/* Toolbar */}
      <div className="h-9 border-b border-white/5 flex items-center px-2 gap-1 bg-white/[0.02]">
        <button onClick={saveFile} className="p-1.5 rounded hover:bg-white/5 text-gray-300 transition-colors" title="Save (Ctrl+S)">
          <Save className="w-3.5 h-3.5" />
        </button>
        <button onClick={runFile} className="p-1.5 rounded hover:bg-white/5 text-[#4ADE80] transition-colors" title="Run">
          <Play className="w-3.5 h-3.5" />
        </button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        <button onClick={() => setShowTerminal(!showTerminal)} className={`p-1.5 rounded transition-colors ${showTerminal ? 'bg-white/10 text-[#00F0FF]' : 'hover:bg-white/5 text-gray-300'}`} title="Toggle Terminal">
          <SplitSquareHorizontal className="w-3.5 h-3.5" />
        </button>
        <div className="flex-1" />
        {activeFile && (
          <span className="text-[10px] text-gray-500">
            {activeFile.language.toUpperCase()} {activeFile.modified && '•'}
          </span>
        )}
      </div>

      <div className="flex-1 flex min-h-0">
        {/* File Explorer */}
        <div className="w-48 border-r border-white/5 flex flex-col bg-white/[0.02]">
          <div className="h-7 flex items-center justify-between px-2 border-b border-white/5">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">Explorer</span>
            <div className="flex gap-0.5">
              <button onClick={() => setCreatingFile(true)} className="p-0.5 rounded hover:bg-white/5 text-gray-400">
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin py-1">
            {renderTree('projects')}
            {creatingFile && (
              <div className="px-2 py-0.5" style={{ paddingLeft: '16px' }}>
                <input
                  type="text"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleCreateFile(); if (e.key === 'Escape') { setCreatingFile(false); setNewFileName(''); }}}
                  onBlur={() => { if (newFileName.trim()) handleCreateFile(); else { setCreatingFile(false); setNewFileName(''); }}}
                  placeholder="filename.ext"
                  className="w-full bg-white/10 rounded px-1.5 py-0.5 text-[11px] text-white outline-none"
                  autoFocus
                />
              </div>
            )}
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Tabs */}
          {openFiles.length > 0 && (
            <div className="h-8 flex items-center bg-white/[0.02] border-b border-white/5 overflow-x-auto scrollbar-thin">
              {openFiles.map(file => (
                <button
                  key={file.id}
                  onClick={() => setActiveFileId(file.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 text-[11px] border-r border-white/5 min-w-0 transition-colors ${
                    activeFileId === file.id ? 'bg-white/5 text-white border-t-2 border-t-[#00F0FF]' : 'text-gray-400 hover:bg-white/5'
                  }`}
                >
                  <FileText className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{file.name}{file.modified && ' •'}</span>
                  <X 
                    className="w-3 h-3 flex-shrink-0 hover:text-red-400 ml-1" 
                    onClick={(e) => { e.stopPropagation(); closeFile(file.id); }}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Editor */}
          <div className="flex-1 min-h-0">
            {activeFile ? (
              <Editor
                height="100%"
                language={activeFile.language}
                value={activeFile.content}
                onChange={handleEditorChange}
                theme="vs-dark"
                options={{
                  fontSize: 13,
                  fontFamily: 'JetBrains Mono, monospace',
                  minimap: { enabled: true },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                  wordWrap: 'on',
                  lineNumbers: 'on',
                  folding: true,
                  renderWhitespace: 'selection',
                  bracketPairColorization: { enabled: true },
                }}
                loading={
                  <div className="flex items-center justify-center h-full text-gray-500 text-xs">
                    Loading editor...
                  </div>
                }
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <svg className="w-12 h-12 mb-3 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <p className="text-sm">Alfa Code Studio</p>
                <p className="text-xs mt-1">Select a file to start editing</p>
                <div className="mt-4 space-y-1 text-[10px] text-gray-600">
                  <p>Ctrl+S to save</p>
                  <p>Ctrl+N for new file</p>
                </div>
              </div>
            )}
          </div>

          {/* Integrated Terminal */}
          {showTerminal && (
            <div className="h-32 border-t border-white/5 bg-black flex flex-col">
              <div className="h-6 flex items-center px-2 bg-white/[0.02] border-b border-white/5">
                <span className="text-[10px] text-gray-500 uppercase">Terminal</span>
              </div>
              <div className="flex-1 overflow-y-auto p-2 scrollbar-thin font-mono-os text-[10px]">
                {terminalOutput.map((line, i) => (
                  <div key={i} className={`${line.startsWith('$') ? 'text-[#00F0FF]' : 'text-gray-300'}`}>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
