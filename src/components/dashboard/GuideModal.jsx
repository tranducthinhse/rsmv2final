import React, { useState } from 'react';
import { X, Code, Briefcase, PenTool, TrendingUp } from 'lucide-react';

// Dữ liệu tĩnh cho hướng dẫn (Sau này có thể fetch từ Supabase)
const GUIDE_DATA = [
  {
    id: 'general',
    title: 'Quy tắc chung',
    icon: <Briefcase size={18} />,
    content: [
      { title: 'Độ dài lý tưởng', text: 'CV nên gói gọn trong 1-2 trang A4. Nhà tuyển dụng chỉ dành trung bình 6 giây để lướt qua một CV.' },
      { title: 'Lỗi chính tả', text: 'Tuyệt đối không sai lỗi chính tả. Hãy rà soát kỹ hoặc dùng công cụ kiểm tra trước khi xuất file.' },
      { title: 'Thông tin liên hệ', text: 'Đảm bảo email chuyên nghiệp (ví dụ: nam.nguyen@gmail.com thay vì boy_lanh_lung@yahoo.com).' }
    ]
  },
  {
    id: 'it',
    title: 'Công nghệ thông tin',
    icon: <Code size={18} />,
    content: [
      { title: 'Kỹ năng (Skills)', text: 'Phân loại rõ ràng: Languages (Java, JS), Frameworks (React, Spring), Tools (Git, Docker).' },
      { title: 'Dự án (Projects)', text: 'Mô tả theo mô hình STAR: Tình huống, Nhiệm vụ, Hành động và Kết quả. Đừng quên dẫn link GitHub demo.' },
      { title: 'Chứng chỉ', text: 'Ưu tiên các chứng chỉ quốc tế như AWS, Google Cloud, Cisco nếu có.' }
    ]
  },
  {
    id: 'marketing',
    title: 'Marketing / Design',
    icon: <PenTool size={18} />,
    content: [
      { title: 'Portfolio', text: 'Bắt buộc phải có đường dẫn đến Portfolio (Behance, Dribbble hoặc Website cá nhân).' },
      { title: 'Số liệu', text: 'Đưa ra con số cụ thể cho thành tích: "Tăng 20% traffic trong 3 tháng", "Quản lý ngân sách 50 triệu/tháng".' },
      { title: 'Thẩm mỹ', text: 'CV của bạn chính là một sản phẩm thiết kế. Hãy chú trọng màu sắc và bố cục.' }
    ]
  },
  {
    id: 'business',
    title: 'Kinh doanh / Sale',
    icon: <TrendingUp size={18} />,
    content: [
      { title: 'Doanh số', text: 'Nhấn mạnh vào KPI đạt được và doanh thu mang về. Sử dụng động từ mạnh: Đạt được, Thúc đẩy, Đàm phán...' },
      { title: 'Kỹ năng mềm', text: 'Giao tiếp, Đàm phán, Xử lý từ chối là những từ khóa quan trọng cần xuất hiện.' }
    ]
  }
];

export default function GuideModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('general');

  const activeContent = GUIDE_DATA.find(g => g.id === activeTab);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[80vh]">
        
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-slate-100 flex flex-col">
          <div className="p-5 border-b border-slate-100">
            <h2 className="font-bold text-lg text-slate-800">Cẩm nang CV</h2>
            <p className="text-xs text-slate-500 mt-1">Mẹo viết CV chuẩn ATS</p>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-1">
            {GUIDE_DATA.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                  activeTab === item.id 
                    ? 'bg-blue-100 text-blue-700 shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item.icon}
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center md:hidden">
             <span className="font-bold">Nội dung</span>
             <button onClick={onClose}><X size={20}/></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 md:p-8">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                {activeContent.icon} {activeContent.title}
              </h3>
              <button onClick={onClose} className="hidden md:block text-slate-400 hover:text-slate-600 bg-slate-100 p-2 rounded-full hover:bg-slate-200 transition">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              {activeContent.content.map((block, idx) => (
                <div key={idx} className="bg-slate-50 p-5 rounded-xl border border-slate-100 hover:border-blue-200 transition">
                  <h4 className="font-bold text-slate-900 mb-2">{idx + 1}. {block.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{block.text}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg border border-yellow-100">
              💡 <strong>Mẹo nhỏ:</strong> Bạn có thể áp dụng ngay các từ khóa này vào phần "Kinh nghiệm làm việc" để tăng điểm hiển thị với nhà tuyển dụng.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}