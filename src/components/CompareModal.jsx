// src/components/CompareModal.jsx
import React from 'react';
import PreviewPanel from './PreviewPanel';
import { X } from 'lucide-react';

export default function CompareModal({ cv1, cv2, onClose }) {
  if (!cv1 || !cv2) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/90 z-50 flex flex-col h-screen animate-in fade-in duration-200">
      {/* Header */}
      <div className="bg-white px-6 py-3 flex justify-between items-center shadow-md shrink-0 h-16">
        <h2 className="font-bold text-slate-800 text-lg flex items-center gap-2">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">So sánh phiên bản</span>
        </h2>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <X size={20} className="text-slate-500" />
        </button>
      </div>

      {/* Body: 2 Cột Song Song */}
      <div className="flex-1 flex overflow-hidden">
        {/* CV 1 */}
        <div className="flex-1 bg-slate-200 p-4 overflow-y-auto border-r border-slate-300 flex flex-col items-center">
          <div className="mb-4 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-bold text-slate-700">
            Bản 1: {cv1.title}
          </div>
          {/* Scale nhỏ lại một chút để vừa màn hình */}
          <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl origin-top scale-[0.6] xl:scale-[0.75]">
             <PreviewPanel cvData={cv1.content} />
          </div>
        </div>

        {/* CV 2 */}
        <div className="flex-1 bg-slate-200 p-4 overflow-y-auto flex flex-col items-center">
          <div className="mb-4 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-bold text-slate-700">
            Bản 2: {cv2.title}
          </div>
          <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl origin-top scale-[0.6] xl:scale-[0.75]">
             <PreviewPanel cvData={cv2.content} />
          </div>
        </div>
      </div>
    </div>
  );
}