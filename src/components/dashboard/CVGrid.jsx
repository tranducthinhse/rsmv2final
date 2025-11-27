import React from 'react';
import { Copy, Trash2, CheckSquare, Square } from 'lucide-react';

export default function CVGrid({ 
  resumes, isGuest, selectedIds, 
  onCreate, onNavigate, onDuplicate, onDelete, onToggleSelect 
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Create New Card */}
      <div onClick={onCreate} className="bg-white rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center h-72 cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 transition group">
        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition text-2xl text-slate-400 group-hover:text-blue-600 group-hover:bg-white">+</div>
        <h3 className="text-sm font-semibold text-slate-600 group-hover:text-blue-700">Tạo bản mới</h3>
      </div>

      {/* Resume Cards */}
      {resumes.map((cv) => (
        <div key={cv.id} onClick={() => onNavigate(cv.id)} className={`bg-white rounded-xl border transition-all duration-200 cursor-pointer flex flex-col h-72 relative group overflow-hidden ${selectedIds.includes(cv.id) ? 'ring-2 ring-blue-500 border-blue-500' : 'border-slate-200 hover:shadow-lg hover:-translate-y-1'}`}>
          
          {/* Select Checkbox */}
          {!isGuest && (
            <div className="absolute top-3 left-3 z-20" onClick={(e) => onToggleSelect(e, cv.id)}>
              {selectedIds.includes(cv.id) ? <CheckSquare className="text-blue-600 bg-white rounded" /> : <Square className="text-slate-400 bg-white/80 rounded hover:text-slate-600" />}
            </div>
          )}

          {/* Thumbnail / Placeholder */}
          <div className="flex-1 bg-slate-100 border-b border-slate-100 relative flex items-center justify-center">
            <span className="text-5xl opacity-10 select-none">📄</span>
            {/* Hover Actions */}
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2 backdrop-blur-[1px]">
               {!isGuest && (
                 <>
                  <button onClick={(e) => onDuplicate(e, cv)} className="bg-white p-2 rounded-full shadow-md text-slate-600 hover:text-blue-600 hover:scale-110 transition" title="Nhân bản"><Copy size={16} /></button>
                  <button onClick={(e) => onDelete(e, cv.id)} className="bg-white p-2 rounded-full shadow-md text-slate-600 hover:text-red-600 hover:scale-110 transition" title="Xóa"><Trash2 size={16} /></button>
                 </>
               )}
            </div>
          </div>

          {/* Footer Info */}
          <div className="p-4">
            <h3 className="font-bold text-slate-800 text-sm truncate mb-1" title={cv.title}>{cv.title}</h3>
            <p className="text-[11px] text-slate-400">Cập nhật: {new Date(cv.updated_at).toLocaleDateString('vi-VN')}</p>
          </div>
        </div>
      ))}
    </div>
  );
}