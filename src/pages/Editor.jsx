import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { Copy, Check, ChevronLeft, Edit3, Save, Share2, Printer, Sparkles } from 'lucide-react';

import InputPanel from '../components/InputPanel';
import PreviewPanel from '../components/PreviewPanel';
import AIAssistant from '../components/AIAssistant';
import { useResume } from '../hooks/useResume';

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Custom Hook
  const { cvData, cvTitle, setCvTitle, loading, isPublic, actions, saveCV, togglePublicState } = useResume(id);

  const [showAI, setShowAI] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const contentRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: contentRef,
    documentTitle: cvTitle || `CV-${cvData.personalInfo.fullName}`, 
    onAfterPrint: () => console.log("In thành công"),
  });

  const copyLink = () => {
    const url = `${window.location.origin}/view/${id}`;
    navigator.clipboard.writeText(url);
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <div className="h-screen flex items-center justify-center">Đang tải...</div>;

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans overflow-hidden">
        
      {/* --- HEADER: TRUNG TÂM ĐIỀU KHIỂN --- */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-30 shadow-sm shrink-0">
          
          {/* 1. KHU VỰC TÊN FILE & BACK */}
          <div className="flex items-center gap-4">
              <button onClick={() => navigate('/')} className="text-slate-500 hover:text-slate-800 p-1 hover:bg-slate-100 rounded-full transition-colors">
                  <ChevronLeft size={24} />
              </button>
              
              <div className="relative group">
                  <input 
                      value={cvTitle}
                      onChange={(e) => setCvTitle(e.target.value)}
                      className="text-lg font-bold text-slate-800 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded px-2 py-1 outline-none transition-all w-64 truncate"
                      placeholder="Tên CV (VD: Java Dev 2024)..."
                  />
                  <Edit3 size={14} className="text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none" />
              </div>
          </div>

          {/* 2. THANH CÔNG CỤ (ACTIONS TOOLBAR) */}
          <div className="flex items-center gap-3">
              {/* Nút AI */}
              <button 
                onClick={() => setShowAI(true)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors border border-purple-200"
              >
                  <Sparkles size={16} />
                  <span>AI Hỗ trợ</span>
              </button>

              <div className="h-6 w-px bg-slate-300 mx-1"></div>

              {/* Nút Chia sẻ */}
              <button 
                onClick={() => setShowShareModal(!showShareModal)}
                className={`p-2 rounded-md transition-colors ${isPublic ? 'text-green-600 bg-green-50 hover:bg-green-100' : 'text-slate-600 hover:bg-slate-100'}`}
                title="Chia sẻ"
              >
                  <Share2 size={20} />
              </button>

              {/* Nút In/Tải về */}
              <button 
                onClick={handlePrint}
                className="p-2 text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                title="Tải PDF"
              >
                  <Printer size={20} />
              </button>

              {/* Nút Lưu (Chính) */}
              <button 
                onClick={saveCV} 
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-all shadow-sm active:scale-95"
              >
                  <Save size={16} />
                  <span>Lưu lại</span>
              </button>
          </div>
      </header>

      {/* --- BODY --- */}
      <div className="flex flex-1 overflow-hidden relative">
          
          {/* MODAL & AI */}
          {showAI && <AIAssistant cvData={cvData} onClose={() => setShowAI(false)} />}

          {showShareModal && (
            <div className="absolute top-4 right-16 w-80 bg-white rounded-xl shadow-2xl border border-slate-100 p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-800">Chia sẻ CV</h3>
                    <button onClick={() => setShowShareModal(false)} className="text-slate-400 hover:text-slate-600">&times;</button>
                </div>
                <div className="flex items-center justify-between mb-4 bg-slate-50 p-3 rounded-lg">
                    <span className="text-sm text-slate-600">Chế độ công khai</span>
                    <button onClick={togglePublicState} className={`w-10 h-5 rounded-full flex items-center transition-colors p-1 ${isPublic ? 'bg-green-500 justify-end' : 'bg-slate-300 justify-start'}`}>
                        <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
                    </button>
                </div>
                {isPublic && (
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Link chia sẻ</label>
                        <div className="flex gap-2">
                            <input readOnly value={`${window.location.origin}/view/${id}`} className="flex-1 bg-slate-50 border border-slate-200 text-slate-600 text-xs px-2 rounded focus:outline-none" />
                            <button onClick={copyLink} className="bg-slate-800 hover:bg-slate-900 text-white p-2 rounded transition-colors">
                                {copied ? <Check size={14} /> : <Copy size={14} />}
                            </button>
                        </div>
                    </div>
                )}
            </div>
          )}

          {/* CỘT TRÁI: INPUT (Đã bỏ các nút onSave, onPrint...) */}
          <div className="w-full md:w-[420px] bg-white border-r border-slate-200 flex flex-col h-full z-20 shadow-xl relative">
             {/* 3. LOẠI BỎ onSave, onPrint, onShare ở đây.
                Lưu ý: Bạn cần vào file InputPanel.jsx xóa các nút bấm tương ứng đi nhé 
             */}
             <InputPanel 
                cvData={cvData} 
                functions={actions} 
                onOpenAI={() => setShowAI(true)}
             />
          </div>

          {/* CỘT PHẢI: PREVIEW */}
          <div className="flex-1 bg-slate-200/80 p-4 md:p-8 overflow-y-auto flex justify-center items-start h-full">
            <div ref={contentRef} className="shadow-2xl print:shadow-none bg-white">
               <PreviewPanel cvData={cvData} />
            </div>
          </div>
      </div>
    </div>
  );
}