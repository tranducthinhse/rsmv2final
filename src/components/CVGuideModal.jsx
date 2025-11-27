// src/components/CVGuideModal.jsx
import React, { useState } from 'react';
import { X, BookOpen, Code, TrendingUp, Briefcase, ChevronRight } from 'lucide-react';

// Dữ liệu hướng dẫn mẫu (Hardcoded)
const guideData = [
  {
    id: 'it',
    title: 'Công nghệ thông tin (IT/Dev)',
    icon: Code,
    color: 'bg-blue-100 text-blue-600',
    tips: [
      'Link GitHub/Portfolio là bắt buộc.',
      'Liệt kê kỹ năng theo nhóm (Languages, Frameworks, Tools).',
      'Mô tả dự án: Nêu rõ công nghệ sử dụng và vai trò của bạn.',
      'Tránh liệt kê các kỹ năng quá cũ hoặc không liên quan.'
    ]
  },
  {
    id: 'marketing',
    title: 'Marketing & Sales',
    icon: TrendingUp,
    color: 'bg-purple-100 text-purple-600',
    tips: [
      'Con số là vua: Tăng trưởng bao nhiêu %? Doanh số đạt được?',
      'Nhấn mạnh kỹ năng mềm và khả năng giao tiếp.',
      'Đính kèm link các chiến dịch hoặc bài viết đã thực hiện.',
      'Sử dụng các từ khóa: SEO, Content, KPIs, ROI...'
    ]
  },
  {
    id: 'general',
    title: 'Quy tắc chung (Mọi ngành)',
    icon: Briefcase,
    color: 'bg-green-100 text-green-600',
    tips: [
      'Độ dài lý tưởng: 1-2 trang A4.',
      'Kiểm tra lỗi chính tả ít nhất 2 lần (hoặc dùng AI của chúng tôi).',
      'Sử dụng động từ mạnh (Action Verbs) ở đầu câu.',
      'Lưu file dưới dạng PDF để không bị lỗi font.'
    ]
  }
];

export default function CVGuideModal({ onClose }) {
  const [selectedGuide, setSelectedGuide] = useState(guideData[0]);

  return (
    <div 
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}  // CLICK RA NGOÀI -> ĐÓNG
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex h-[500px]"
        onClick={(e) => e.stopPropagation()}  // CHẶN CLICK LAN RA NGOÀI
      >
        
        {/* Sidebar Danh mục */}
        <div className="w-1/3 bg-slate-50 border-r border-slate-200 p-4 overflow-y-auto">
          <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
            <BookOpen size={20} className="text-blue-600" /> Cẩm nang CV
          </h3>
          <div className="space-y-2">
            {guideData.map((guide) => (
              <button
                key={guide.id}
                onClick={() => setSelectedGuide(guide)}
                className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-all ${
                  selectedGuide.id === guide.id 
                    ? 'bg-white shadow-md border border-slate-200 ring-1 ring-blue-500/20' 
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <div className={`p-2 rounded-full ${guide.color}`}>
                  <guide.icon size={16} />
                </div>
                <span className="text-sm font-medium">{guide.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Nội dung chi tiết */}
        <div className="w-2/3 flex flex-col">
          <div className="p-6 flex justify-between items-center border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800">{selectedGuide.title}</h2>
            
            {/* NÚT ĐÓNG */}
            <button 
              onClick={(e) => {
                e.stopPropagation();    // CHẮN LAN SỰ KIỆN
                onClose();              // ĐÓNG MODAL
              }} 
              className="p-1 hover:bg-slate-100 rounded-full transition"
            >
              <X size={20} className="text-slate-400" />
            </button>
          </div>
          
          <div className="p-8 overflow-y-auto flex-1">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              Lời khuyên chuyên gia
            </h4>

            <ul className="space-y-4">
              {selectedGuide.tips.map((tip, index) => (
                <li key={index} className="flex gap-3 items-start group">
                  <ChevronRight size={18} className="text-blue-500 mt-0.5 shrink-0 group-hover:translate-x-1 transition-transform" />
                  <span className="text-slate-700 leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm text-blue-800">
              💡 <strong>Mẹo:</strong> Sử dụng tính năng <strong>AI Hỗ trợ</strong> trong trình chỉnh sửa để áp dụng ngay các lời khuyên này vào CV của bạn!
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
