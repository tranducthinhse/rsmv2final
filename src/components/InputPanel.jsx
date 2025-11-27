// src/components/InputPanel.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { 
  User, Briefcase, GraduationCap, Zap, Layers, Award, Star, 
  Save, ArrowLeft, Palette, Layout, Download, Share2, Sparkles
} from 'lucide-react';

import { SortableItem } from './SortableItem';
import { SortableSection } from './SortableSection';

export default function InputPanel({ 
  cvData, functions, onSave, onPrint, onShare, isPublic, onOpenAI 
}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('content');

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const sectionConfig = {
    experience: { title: 'Kinh nghiệm', icon: Briefcase },
    education: { title: 'Học vấn', icon: GraduationCap },
    skills: { title: 'Kỹ năng', icon: Zap },
    projects: { title: 'Dự án', icon: Layers },
    certifications: { title: 'Chứng chỉ', icon: Award },
    activities: { title: 'Hoạt động', icon: Star },
  };

  const inputClass = "w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm text-slate-700 focus:ring-2 focus:ring-slate-800 focus:border-transparent outline-none transition-all placeholder:text-slate-400";
  const labelClass = "block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5";

  // --- HELPER: NÚT KÍCH HOẠT AI ---
  const AITrigger = ({ text, section, field, index }) => (
    <button
      onClick={(e) => {
        e.preventDefault();
        onOpenAI({
          mode: 'rewrite',
          content: text,
          section: section,
          field: field,
          index: index
        });
      }}
      className="absolute top-0 right-0 -mt-1 -mr-1 p-1.5 bg-purple-50 text-purple-600 rounded-full hover:bg-purple-100 transition shadow-sm border border-purple-100 group/ai"
      title="Dùng AI viết lại hay hơn"
    >
      <Sparkles size={12} className="group-hover/ai:animate-pulse" />
    </button>
  );

  // Hàm render các ô input
  const renderFields = (key, item, index) => {
    const { updateItem } = functions;
    
    // 1. KINH NGHIỆM
    if (key === 'experience') return (
        <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
                <div><label className={labelClass}>Công ty</label><input name="company" value={item.company} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
                <div><label className={labelClass}>Vị trí</label><input name="position" value={item.position} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className={labelClass}>Bắt đầu</label><input name="startDate" value={item.startDate} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
                <div><label className={labelClass}>Kết thúc</label><input name="endDate" value={item.endDate} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
            </div>
            <div className="relative">
                <label className={labelClass}>Mô tả</label>
                <AITrigger text={item.description} section="experience" field="description" index={index} />
                <textarea name="description" rows="3" value={item.description} onChange={(e) => updateItem(key, index, e)} className={inputClass} placeholder="Mô tả công việc..." />
            </div>
        </div>
    );
    
    // 2. DỰ ÁN
    if (key === 'projects') return (
        <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
                <div><label className={labelClass}>Tên dự án</label><input name="name" value={item.name} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
                <div><label className={labelClass}>Link</label><input name="link" value={item.link} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
            </div>
            <div className="relative">
                <label className={labelClass}>Mô tả</label>
                <AITrigger text={item.description} section="projects" field="description" index={index} />
                <textarea name="description" rows="3" value={item.description} onChange={(e) => updateItem(key, index, e)} className={inputClass} placeholder="Công nghệ, chức năng..." />
            </div>
        </div>
    );

    // 3. KỸ NĂNG
    if (key === 'skills') return (
        <div className="flex gap-3">
            <div className="flex-1"><label className={labelClass}>Kỹ năng</label><input name="name" value={item.name} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
            <div className="w-1/3">
                <label className={labelClass}>Trình độ</label>
                <select name="level" value={item.level} onChange={(e) => updateItem(key, index, e)} className="w-full p-2 bg-white border border-slate-300 rounded-md text-sm outline-none h-[38px] mt-[1px]">
                    <option>Cơ bản</option><option>Trung bình</option><option>Thành thạo</option><option>Chuyên gia</option>
                </select>
            </div>
        </div>
    );

    // 4. HỌC VẤN (FIX LỖI: Thêm khối riêng cho Học vấn để dùng đúng name="school")
    if (key === 'education') return (
        <div className="space-y-3">
            <div><label className={labelClass}>Trường học</label><input name="school" value={item.school} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
            <div><label className={labelClass}>Ngành / Bằng cấp</label><input name="degree" value={item.degree} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className={labelClass}>Bắt đầu</label><input name="startDate" value={item.startDate} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
                <div><label className={labelClass}>Kết thúc</label><input name="endDate" value={item.endDate} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
            </div>
        </div>
    );

    // 5. CÁC MỤC CÒN LẠI (Chứng chỉ, Hoạt động)
    return (
        <div className="space-y-3">
            <div><label className={labelClass}>Tên / Tiêu đề</label><input name="name" value={item.name} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>
            {item.role !== undefined && <div><label className={labelClass}>Vai trò</label><input name="role" value={item.role} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>}
            {item.issuer !== undefined && <div><label className={labelClass}>Nơi cấp</label><input name="issuer" value={item.issuer} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>}
            {item.year !== undefined && <div><label className={labelClass}>Năm</label><input name="year" value={item.year} onChange={(e) => updateItem(key, index, e)} className={inputClass} /></div>}
            {item.description !== undefined && (
                <div className="relative">
                    <label className={labelClass}>Mô tả</label>
                    <AITrigger text={item.description} section={key} field="description" index={index} />
                    <textarea name="description" value={item.description} onChange={(e) => updateItem(key, index, e)} className={inputClass} rows="2" />
                </div>
            )}
        </div>
    );
  };

  return (
    <div className="flex h-full">
      {/* SIDEBAR NAV */}
      <div className="w-16 bg-white border-r border-slate-200 flex flex-col items-center py-4 z-30 shrink-0">
        <button onClick={() => navigate('/')} className="p-2 mb-6 text-slate-400 hover:text-slate-800 transition"><ArrowLeft size={20} /></button>
        <div className="space-y-4 w-full px-2">
            <button onClick={() => setActiveTab('content')} className={`w-full p-2 rounded-lg flex flex-col items-center gap-1 transition ${activeTab === 'content' ? 'bg-slate-100 text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}>
                <Layout size={20} /><span className="text-[10px] font-bold">Nội dung</span>
            </button>
            <button onClick={() => setActiveTab('design')} className={`w-full p-2 rounded-lg flex flex-col items-center gap-1 transition ${activeTab === 'design' ? 'bg-slate-100 text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}>
                <Palette size={20} /><span className="text-[10px] font-bold">Thiết kế</span>
            </button>
        </div>
      </div>

      {/* MAIN PANEL */}
      <div className="flex-1 bg-white border-r border-slate-200 flex flex-col h-full z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)] min-w-0">
        <div className="flex-1 overflow-y-auto p-5 pb-24 custom-scrollbar">
          {activeTab === 'content' && (
            <>
                {/* Upload Ảnh */}
                <div className="flex items-center gap-4 mb-6 bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="w-14 h-14 rounded-full bg-white border border-slate-200 overflow-hidden flex items-center justify-center shadow-sm shrink-0">
                    {cvData.personalInfo.avatar ? <img src={cvData.personalInfo.avatar} alt="Avt" className="w-full h-full object-cover" /> : <User size={20} className="text-slate-300" />}
                  </div>
                  <label className="cursor-pointer bg-white border border-slate-200 hover:border-slate-300 text-slate-600 px-3 py-1.5 rounded text-xs font-semibold transition shadow-sm block text-center">
                      Chọn ảnh <input type="file" accept="image/*" className="hidden" onChange={functions.handleImageUpload} />
                  </label>
                </div>

                {/* Thông tin cá nhân */}
                <details className="group border border-slate-200 bg-white rounded-lg overflow-hidden mb-3 shadow-sm" open>
                    <summary className="flex items-center justify-between p-3.5 cursor-pointer bg-white select-none list-none">
                        <div className="flex items-center gap-2.5 text-slate-700 font-semibold text-sm"><User size={16} className="text-slate-400"/> Thông tin cá nhân</div>
                    </summary>
                    <div className="p-4 bg-slate-50/50 border-t border-slate-100 space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="col-span-2"><label className={labelClass}>Họ tên</label><input name="fullName" value={cvData.personalInfo.fullName} onChange={functions.handlePersonalInfoChange} className={inputClass} /></div>
                            <div className="col-span-2"><label className={labelClass}>Chức danh</label><input name="jobTitle" value={cvData.personalInfo.jobTitle} onChange={functions.handlePersonalInfoChange} className={inputClass} /></div>
                            <div><label className={labelClass}>Email</label><input name="email" value={cvData.personalInfo.email} onChange={functions.handlePersonalInfoChange} className={inputClass} /></div>
                            <div><label className={labelClass}>SĐT</label><input name="phone" value={cvData.personalInfo.phone} onChange={functions.handlePersonalInfoChange} className={inputClass} /></div>
                            <div className="col-span-2"><label className={labelClass}>Địa chỉ</label><input name="address" value={cvData.personalInfo.address} onChange={functions.handlePersonalInfoChange} className={inputClass} /></div>
                            
                            {/* AI CHO PHẦN GIỚI THIỆU */}
                            <div className="col-span-2 relative">
                                <label className={labelClass}>Giới thiệu</label>
                                <AITrigger 
                                    text={cvData.personalInfo.summary} 
                                    section="summary" 
                                    field="summary"
                                    index={0} 
                                />
                                <textarea name="summary" rows="3" value={cvData.personalInfo.summary} onChange={functions.handlePersonalInfoChange} className={inputClass} placeholder="Tóm tắt ngắn gọn về bản thân..." />
                            </div>
                        </div>
                    </div>
                </details>

                {/* Kéo thả Sections */}
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={functions.handleSectionDragEnd}>
                    <SortableContext items={cvData.sectionOrder} strategy={verticalListSortingStrategy}>
                    {cvData.sectionOrder.map((key) => (
                        <SortableSection key={key} id={key} title={sectionConfig[key].title} icon={sectionConfig[key].icon} onAdd={() => functions.addItem(key)}>
                            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e) => functions.handleItemDragEnd(e, key)}>
                                <SortableContext items={cvData[key]} strategy={verticalListSortingStrategy}>
                                    {cvData[key].map((item, index) => (
                                        <SortableItem key={item.id} id={item.id} onDelete={() => functions.removeItem(key, index)}>
                                            {renderFields(key, item, index)}
                                        </SortableItem>
                                    ))}
                                </SortableContext>
                            </DndContext>
                            {cvData[key].length === 0 && <div className="text-center text-gray-400 text-xs py-2">Chưa có dữ liệu</div>}
                        </SortableSection>
                    ))}
                    </SortableContext>
                </DndContext>
            </>
          )}

          {/* TAB THIẾT KẾ */}
          {activeTab === 'design' && (
            <div className="space-y-6">
                <div>
                    <label className={labelClass}>Mẫu CV</label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                        {['modern', 'classic', 'minimalist'].map(t => (
                            <button key={t} onClick={() => functions.updateSettings('template', t)} className={`p-3 border rounded-lg text-sm font-medium capitalize transition-all ${cvData.settings.template === t ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'}`}>{t}</button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className={labelClass}>Màu chủ đạo</label>
                    <div className="flex flex-wrap gap-3 mt-2">
                        {['#0f172a', '#2563eb', '#059669', '#dc2626', '#d97706', '#7c3aed', '#be185d'].map(c => (
                            <button key={c} onClick={() => functions.updateSettings('color', c)} className={`w-8 h-8 rounded-full border-2 transition-all ${cvData.settings.color === c ? 'border-slate-400 scale-110 ring-2 ring-offset-1 ring-slate-200' : 'border-transparent'}`} style={{ backgroundColor: c }} />
                        ))}
                    </div>
                </div>
                <div>
                    <label className={labelClass}>Font chữ</label>
                    <select value={cvData.settings.font} onChange={(e) => functions.updateSettings('font', e.target.value)} className="w-full mt-2 p-2.5 bg-white border border-slate-300 rounded-md text-sm outline-none focus:ring-2 focus:ring-slate-800">
                        <option value="Inter, sans-serif">Inter (Hiện đại)</option>
                        <option value="'Times New Roman', serif">Times New Roman (Cổ điển)</option>
                        <option value="'Merriweather', serif">Merriweather (Báo chí)</option>
                        <option value="'Roboto', sans-serif">Roboto (Gọn gàng)</option>
                    </select>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}