import React from 'react';
import { GitCompare } from 'lucide-react';

export default function CompareActionBar({ selectedCount, onCompare, onCancel }) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-6 z-50 animate-in slide-in-from-bottom-4">
      <span className="text-sm font-medium">{selectedCount} CV đã chọn</span>
      <div className="h-4 w-[1px] bg-slate-700"></div>
      <button 
        disabled={selectedCount !== 2} 
        onClick={onCompare} 
        className={`flex items-center gap-2 text-sm font-bold transition ${selectedCount === 2 ? 'text-white hover:text-blue-300' : 'text-slate-500 cursor-not-allowed'}`}
      >
        <GitCompare size={16} /> So sánh ngay
      </button>
      <button onClick={onCancel} className="text-xs text-slate-400 hover:text-white ml-2">Hủy</button>
    </div>
  );
}