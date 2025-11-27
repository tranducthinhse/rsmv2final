// src/components/SortableSection.jsx
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Plus, ChevronDown } from 'lucide-react';

export function SortableSection({ id, title, icon: Icon, children, onAdd }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <details 
      ref={setNodeRef} 
      style={style} 
      className={`group border border-slate-200 bg-white rounded-lg overflow-hidden mb-3 shadow-sm transition-all ${isDragging ? 'opacity-50 z-50' : 'hover:border-slate-300'}`} 
      open
    >
      <summary className="flex items-center justify-between p-3.5 cursor-pointer bg-white select-none list-none">
        <div className="flex items-center gap-3">
          {/* Tay cầm kéo thả */}
          <div {...attributes} {...listeners} className="cursor-grab text-slate-300 hover:text-slate-600 p-1 -ml-1">
             <GripVertical size={16} />
          </div>
          <div className="flex items-center gap-2.5 text-slate-700 font-semibold text-sm">
            <div className="p-1.5 bg-slate-50 rounded-md text-slate-500">
              <Icon size={16} />
            </div>
            <span>{title}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => { e.preventDefault(); onAdd(); }} 
            className="flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 px-2 py-1 rounded border border-slate-200 transition-all uppercase tracking-wide"
          >
            <Plus size={12} /> Thêm
          </button>
          <ChevronDown size={16} className="text-slate-400 transition-transform group-open:rotate-180" />
        </div>
      </summary>
      
      <div className="p-4 bg-slate-50/50 border-t border-slate-100 space-y-4">
        {children}
      </div>
    </details>
  );
}