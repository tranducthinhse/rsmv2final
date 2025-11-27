// src/components/SortableItem.jsx
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react'; // Import icon mới

export function SortableItem({ id, children, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto', // Đảm bảo khi kéo nó nổi lên trên
    opacity: isDragging ? 0.8 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative group mb-3">
      <div className={`
        relative bg-white border border-gray-200 rounded-md p-4 pl-10 transition-all duration-200
        hover:border-gray-400 hover:shadow-sm
        ${isDragging ? 'shadow-lg ring-2 ring-blue-500/20 border-blue-500' : ''}
      `}>
        
        {/* Tay cầm kéo thả (Grip) - Tinh tế, ẩn hiện khi hover */}
        <div 
          {...attributes} 
          {...listeners} 
          className="absolute top-0 bottom-0 left-0 w-8 flex items-center justify-center cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-600 hover:bg-gray-50 border-r border-transparent hover:border-gray-100 rounded-l-md transition-colors"
          title="Giữ để kéo"
        >
          <GripVertical size={16} />
        </div>

        {/* Nút Xóa - Dùng icon thùng rác nhỏ */}
        <button 
          onClick={onDelete}
          className="absolute top-3 right-3 text-gray-300 hover:text-red-600 hover:bg-red-50 p-1 rounded transition-all opacity-0 group-hover:opacity-100"
          title="Xóa mục này"
        >
          <Trash2 size={16} />
        </button>

        {/* Nội dung Form */}
        <div className="pr-6">
          {children}
        </div>
      </div>
    </div>
  );
}