// src/components/AIAssistant.jsx
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Sparkles, CheckCircle, Lightbulb, BarChart, X, Copy, Loader2, ArrowRight } from 'lucide-react';
import { generateSuggestions, reviewContent, scoreCV } from '../lib/aiService';

export default function AIAssistant({ onClose, cvData, context = null, onApplyContent }) {
  const [activeTab, setActiveTab] = useState('suggest'); 
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [inputText, setInputText] = useState('');

  // Tự động chuyển tab dựa trên ngữ cảnh (Context Aware)
  useEffect(() => {
    if (context) {
      if (context.mode === 'rewrite') {
        setActiveTab('review');
        setInputText(context.content || ''); // Điền sẵn nội dung cũ để sửa
        handleAction('review', context.content); // Tự động chạy luôn
      } else if (context.mode === 'suggest_desc') {
        setActiveTab('suggest');
        setInputText(context.jobTitle || '');
      }
    } else {
      // Mặc định lấy vị trí công việc hiện tại
      setInputText(cvData.personalInfo.jobTitle || '');
    }
  }, [context]);

  const handleAction = async (mode = activeTab, textOverride = null) => {
    setLoading(true);
    setResult('');
    const input = textOverride || inputText;

    try {
      let response = '';
      if (mode === 'suggest') {
        if (!input) return alert("Vui lòng nhập vị trí công việc!");
        response = await generateSuggestions(input);
      } else if (mode === 'review') {
        if (!input) return alert("Chưa có nội dung để review!");
        response = await reviewContent(input);
      } else if (mode === 'score') {
        response = await scoreCV(cvData);
      }
      setResult(response);
    } catch (error) {
      setResult("Lỗi: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh] border border-slate-200">
        
        {/* HEADER */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-4 flex justify-between items-center text-white shadow-md">
          <div className="flex items-center gap-2">
            <Sparkles className="text-yellow-400 animate-pulse" size={20} />
            <h2 className="font-bold text-lg">Trợ lý AI {context?.section ? `(${context.section})` : ''}</h2>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition"><X size={20} /></button>
        </div>

        {/* TABS */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          {[
            { id: 'suggest', label: 'Gợi ý ý tưởng', icon: Lightbulb, color: 'blue' },
            { id: 'review', label: 'Sửa văn phong', icon: CheckCircle, color: 'purple' },
            { id: 'score', label: 'Chấm điểm CV', icon: BarChart, color: 'green' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setResult(''); }} 
              className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${activeTab === tab.id ? `border-${tab.color}-600 text-${tab.color}-700 bg-white` : 'border-transparent text-slate-500 hover:bg-slate-100'}`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {/* BODY */}
        <div className="p-6 overflow-y-auto flex-1 bg-white">
          <div className="mb-6">
            {/* Input Area tùy biến theo Tab */}
            {activeTab === 'suggest' && (
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Vị trí công việc</label>
                <input 
                  type="text" value={inputText} onChange={(e) => setInputText(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                  placeholder="VD: Business Analyst..."
                />
              </div>
            )}
            {activeTab === 'review' && (
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Nội dung cần sửa</label>
                <textarea 
                  rows="4" value={inputText} onChange={(e) => setInputText(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                  placeholder="Dán đoạn văn bạn muốn AI viết lại cho hay hơn..."
                />
              </div>
            )}
            {activeTab === 'score' && (
              <div className="bg-green-50 p-4 rounded-lg border border-green-200 text-sm text-green-800 flex gap-3">
                <BarChart size={20} />
                AI sẽ đóng vai nhà tuyển dụng khó tính để đánh giá toàn bộ CV của bạn.
              </div>
            )}

            {!loading && !result && (
              <button 
                onClick={() => handleAction()} 
                className="mt-4 w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Sparkles size={18} /> Bắt đầu phân tích
              </button>
            )}
          </div>

          {/* LOADING */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-10 gap-3 text-slate-500">
              <Loader2 className="animate-spin text-blue-600" size={32} />
              <p className="text-sm font-medium animate-pulse">AI đang suy nghĩ...</p>
            </div>
          )}

          {/* RESULT AREA */}
          {result && (
            <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden shadow-sm animate-in slide-in-from-bottom-2">
              <div className="bg-white px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                  <Sparkles size={14} className="text-yellow-500" /> Kết quả
                </span>
                <div className="flex gap-2">
                  <button onClick={() => navigator.clipboard.writeText(result)} className="text-slate-400 hover:text-blue-600 transition" title="Copy"><Copy size={16} /></button>
                </div>
              </div>
              
              <div className="p-5 prose prose-sm max-w-none text-slate-700">
                {/* Render Markdown xịn sò */}
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>

              {/* NÚT ÁP DỤNG (Chỉ hiện khi có context để ghi đè) */}
              {context && onApplyContent && (
                <div className="p-3 bg-slate-100 border-t border-slate-200 flex justify-end">
                  <button 
                    onClick={() => { onApplyContent(result); onClose(); }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-all"
                  >
                    <ArrowRight size={16} /> Sử dụng kết quả này
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}