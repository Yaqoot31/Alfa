import { useState, useRef } from 'react';
import {
  Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight,
  List, ListOrdered, Heading1, Heading2, Save, Undo, Redo
} from 'lucide-react';

export default function Writer() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [content, setContent] = useState('<h1>Untitled Document</h1><p>Start typing your document here...</p>');
  const [saved, setSaved] = useState(true);
  const [wordCount, setWordCount] = useState(0);

  const execCommand = (command: string, value: string = '') => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
      setSaved(false);
      updateWordCount();
    }
  };

  const updateWordCount = () => {
    if (editorRef.current) {
      const text = editorRef.current.innerText || '';
      setWordCount(text.trim().split(/\s+/).filter(Boolean).length);
    }
  };

  const handleSave = () => {
    setSaved(true);
  };

  const ToolbarButton = ({ icon: Icon, command, value, title }: { icon: any; command: string; value?: string; title: string }) => (
    <button
      onClick={() => execCommand(command, value || '')}
      className="p-1.5 rounded hover:bg-white/10 transition-colors text-gray-400"
      title={title}
    >
      <Icon className="w-3.5 h-3.5" />
    </button>
  );

  return (
    <div className="h-full flex flex-col bg-[#0B0F19]/60">
      {/* Toolbar */}
      <div className="h-9 border-b border-white/5 flex items-center px-2 gap-0.5 bg-white/[0.02]">
        <ToolbarButton icon={Undo} command="undo" title="Undo" />
        <ToolbarButton icon={Redo} command="redo" title="Redo" />
        <div className="w-px h-4 bg-white/10 mx-1" />
        <ToolbarButton icon={Bold} command="bold" title="Bold" />
        <ToolbarButton icon={Italic} command="italic" title="Italic" />
        <ToolbarButton icon={Underline} command="underline" title="Underline" />
        <div className="w-px h-4 bg-white/10 mx-1" />
        <ToolbarButton icon={AlignLeft} command="justifyLeft" title="Align Left" />
        <ToolbarButton icon={AlignCenter} command="justifyCenter" title="Align Center" />
        <ToolbarButton icon={AlignRight} command="justifyRight" title="Align Right" />
        <div className="w-px h-4 bg-white/10 mx-1" />
        <ToolbarButton icon={List} command="insertUnorderedList" title="Bullet List" />
        <ToolbarButton icon={ListOrdered} command="insertOrderedList" title="Numbered List" />
        <div className="w-px h-4 bg-white/10 mx-1" />
        <ToolbarButton icon={Heading1} command="formatBlock" value="H1" title="Heading 1" />
        <ToolbarButton icon={Heading2} command="formatBlock" value="H2" title="Heading 2" />
        <div className="w-px h-4 bg-white/10 mx-1" />
        <select
          onChange={(e) => execCommand('fontSize', e.target.value)}
          className="bg-white/5 border border-white/10 rounded text-xs text-gray-300 px-1 py-0.5 outline-none"
        >
          <option value="1">8pt</option>
          <option value="2">10pt</option>
          <option value="3">12pt</option>
          <option value="4">14pt</option>
          <option value="5">18pt</option>
          <option value="6">24pt</option>
          <option value="7">36pt</option>
        </select>
        <div className="flex-1" />
        <button
          onClick={handleSave}
          className="flex items-center gap-1 px-2 py-1 rounded bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-colors text-xs"
        >
          <Save className="w-3 h-3" />
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-y-auto p-8 bg-[#0B0F19]/40">
        <div
          ref={editorRef}
          contentEditable
          className="max-w-[8.5in] mx-auto min-h-[11in] bg-[#0B0F19] rounded-lg p-8 shadow-lg border border-white/5 outline-none text-gray-200 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: content }}
          onInput={() => { setSaved(false); updateWordCount(); }}
          style={{ fontSize: '14px' }}
        />
      </div>

      {/* Status Bar */}
      <div className="h-6 border-t border-white/5 flex items-center px-3 text-[10px] text-gray-500 bg-white/[0.02]">
        <span>{wordCount} words</span>
        <span className="mx-2">|</span>
        <span>{saved ? 'Saved' : 'Unsaved'}</span>
        <span className="mx-2">|</span>
        <span>Page 1 of 1</span>
      </div>
    </div>
  );
}
