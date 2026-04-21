import { useState } from 'react';
import {
  Plus, Trash2
} from 'lucide-react';

interface Cell {
  value: string;
  computed?: number;
}

interface Sheet {
  id: string;
  name: string;
  cells: Record<string, Cell>;
  colCount: number;
  rowCount: number;
}

const COL_LABELS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function Calc() {
  const [activeCell, setActiveCell] = useState('A1');
  const [editValue, setEditValue] = useState('');
  const [sheets, setSheets] = useState<Sheet[]>([
    { id: '1', name: 'Sheet1', cells: {}, colCount: 10, rowCount: 20 }
  ]);
  const [activeSheet, setActiveSheet] = useState('1');

  const currentSheet = sheets.find(s => s.id === activeSheet)!;

  const getCellValue = (cellId: string): string => {
    return currentSheet.cells[cellId]?.value || '';
  };

  const getCellDisplay = (cellId: string): string => {
    const cell = currentSheet.cells[cellId];
    if (!cell) return '';
    if (cell.value.startsWith('=')) {
      try {
        const formula = cell.value.substring(1);
        if (formula.match(/^[A-Z]+\d+:[A-Z]+\d+$/)) {
          const result = evaluateRange(formula);
          return result !== null ? result.toString() : '#ERROR';
        }
        const result = evaluateFormula(formula);
        return result !== null ? result.toString() : '#ERROR';
      } catch {
        return '#ERROR';
      }
    }
    return cell.value;
  };

  const evaluateFormula = (formula: string): number | null => {
    const clean = formula.replace(/\s/g, '');
    if (clean.match(/^[A-Z]+\d+$/)) {
      const val = parseFloat(getCellValue(clean));
      return isNaN(val) ? 0 : val;
    }
    const sumMatch = clean.match(/^SUM\(([A-Z]+\d+:[A-Z]+\d+)\)$/i);
    if (sumMatch) {
      return evaluateRange(sumMatch[1]);
    }
    try {
      const result = Function('"use strict"; return (' + clean.replace(/[A-Z]+\d+/g, (ref) => {
        const val = parseFloat(getCellValue(ref));
        return isNaN(val) ? '0' : val.toString();
      }) + ')')();
      return typeof result === 'number' ? result : null;
    } catch {
      return null;
    }
  };

  const evaluateRange = (range: string): number | null => {
    const [start, end] = range.split(':');
    if (!start || !end) return null;
    const startCol = start.match(/[A-Z]+/)?.[0] || '';
    const startRow = parseInt(start.match(/\d+/)?.[0] || '0');
    const endCol = end.match(/[A-Z]+/)?.[0] || '';
    const endRow = parseInt(end.match(/\d+/)?.[0] || '0');
    
    let sum = 0;
    for (let r = startRow; r <= endRow; r++) {
      for (let c = COL_LABELS.indexOf(startCol); c <= COL_LABELS.indexOf(endCol); c++) {
        const cellId = `${COL_LABELS[c]}${r}`;
        const val = parseFloat(getCellValue(cellId));
        if (!isNaN(val)) sum += val;
      }
    }
    return sum;
  };

  const handleCellClick = (cellId: string) => {
    setActiveCell(cellId);
    const value = getCellValue(cellId);
    setEditValue(value);
  };

  const handleCellEdit = (value: string) => {
    setEditValue(value);
  };

  const handleCellCommit = () => {
    setSheets(prev => prev.map(s => {
      if (s.id !== activeSheet) return s;
      return {
        ...s,
        cells: {
          ...s.cells,
          [activeCell]: { value: editValue }
        }
      };
    }));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCellCommit();
      const col = activeCell.match(/[A-Z]+/)?.[0] || '';
      const row = parseInt(activeCell.match(/\d+/)?.[0] || '1');
      setActiveCell(`${col}${row + 1}`);
      setEditValue(getCellValue(`${col}${row + 1}`));
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#0B0F19]/60">
      {/* Toolbar */}
      <div className="h-9 border-b border-white/5 flex items-center px-2 gap-1 bg-white/[0.02]">
        <button className="p-1.5 rounded hover:bg-white/5 text-gray-300 transition-colors">
          <Plus className="w-3.5 h-3.5" />
        </button>
        <button className="p-1.5 rounded hover:bg-white/5 text-gray-300 transition-colors">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        <span className="text-xs text-gray-400">fx</span>
        <input
          type="text"
          value={editValue}
          onChange={(e) => { handleCellEdit(e.target.value); }}
          onBlur={handleCellCommit}
          className="flex-1 bg-white/5 border border-white/10 rounded-lg pl-2 pr-2 py-1 text-xs text-white outline-none focus:border-[#00F0FF]/30"
        />
      </div>

      {/* Formula bar showing active cell */}
      <div className="h-7 border-b border-white/5 flex items-center px-2 bg-white/[0.01]">
        <span className="text-xs text-[#00F0FF] font-mono-os w-12">{activeCell}</span>
      </div>

      {/* Spreadsheet Grid */}
      <div className="flex-1 overflow-auto scrollbar-thin">
        <div className="inline-block min-w-full">
          {/* Header Row */}
          <div className="flex sticky top-0 z-10">
            <div className="w-10 h-7 bg-white/5 border-b border-r border-white/10 flex-shrink-0" />
            {COL_LABELS.slice(0, currentSheet.colCount).map(col => (
              <div key={col} className="w-20 h-7 bg-white/5 border-b border-r border-white/10 flex items-center justify-center text-[10px] text-gray-400 font-mono-os">
                {col}
              </div>
            ))}
          </div>
          
          {/* Data Rows */}
          {Array.from({ length: currentSheet.rowCount }, (_, rowIdx) => rowIdx + 1).map(row => (
            <div key={row} className="flex">
              <div className="w-10 h-6 bg-white/5 border-b border-r border-white/10 flex items-center justify-center text-[10px] text-gray-400 font-mono-os sticky left-0">
                {row}
              </div>
              {COL_LABELS.slice(0, currentSheet.colCount).map(col => {
                const cellId = `${col}${row}`;
                const isActive = activeCell === cellId;
                return (
                  <div
                    key={cellId}
                    onClick={() => handleCellClick(cellId)}
                    className={`w-20 h-6 border-b border-r border-white/5 flex items-center px-1 text-[11px] font-mono-os cursor-pointer transition-colors ${
                      isActive ? 'bg-[#00F0FF]/10 ring-1 ring-[#00F0FF]/40 z-10' : 'hover:bg-white/5'
                    }`}
                  >
                    {isActive ? (
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => handleCellEdit(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={handleCellCommit}
                        className="w-full bg-transparent outline-none text-white"
                        autoFocus
                      />
                    ) : (
                      <span className="truncate text-gray-300">{getCellDisplay(cellId)}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Sheet Tabs */}
      <div className="h-7 border-t border-white/5 flex items-center px-2 gap-0.5 bg-white/[0.02]">
        {sheets.map(sheet => (
          <button
            key={sheet.id}
            onClick={() => setActiveSheet(sheet.id)}
            className={`px-3 py-0.5 text-[10px] rounded-t transition-colors ${
              activeSheet === sheet.id ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5'
            }`}
          >
            {sheet.name}
          </button>
        ))}
        <button className="p-0.5 rounded hover:bg-white/5 text-gray-400">
          <Plus className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
