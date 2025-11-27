// src/hooks/useResume.js
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient'; 
import { arrayMove } from '@dnd-kit/sortable';

export const useResume = (id) => {
  const [loading, setLoading] = useState(true);
  const [isPublic, setIsPublic] = useState(false);
  
  // 1. THÊM STATE CHO TIÊU ĐỀ CV
  const [cvTitle, setCvTitle] = useState('CV chưa đặt tên'); 

  const [cvData, setCvData] = useState({
    personalInfo: { fullName: '', jobTitle: '', email: '', phone: '', address: '', summary: '', avatar: '' },
    experience: [], education: [], skills: [], projects: [], certifications: [], activities: [],
    sectionOrder: ['experience', 'education', 'skills', 'projects', 'certifications', 'activities'],
    settings: { template: 'modern', color: '#0f172a', font: 'Inter, sans-serif' }
  });

  useEffect(() => {
    const fetchCV = async () => {
      if (id === 'guest') {
        const savedData = localStorage.getItem('guest_cv');
        const savedTitle = localStorage.getItem('guest_cv_title'); // Lấy title từ local
        if (savedData) setCvData(JSON.parse(savedData));
        if (savedTitle) setCvTitle(savedTitle);
        setLoading(false);
        return;
      }
      
      const { data, error } = await supabase.from('resumes').select('*').eq('id', id).single();
      if (error) {
        console.error(error);
      } else {
        if (data.content) setCvData(prev => ({ ...prev, ...data.content }));
        setIsPublic(data.is_public);
        // 2. LẤY TITLE TỪ DB (Giả sử bảng resumes có cột 'title')
        if (data.title) setCvTitle(data.title); 
      }
      setLoading(false);
    };
    fetchCV();
  }, [id]);

  // ... (Giữ nguyên các hàm actions: handleItemDragEnd, addItem, v.v...) ...
  const actions = {
      // ... Copy lại toàn bộ logic cũ ở đây ...
      handleItemDragEnd: (e, key) => { /*...*/ },
      handleSectionDragEnd: (e) => { /*...*/ },
      handlePersonalInfoChange: (e) => {
        const { name, value } = e.target;
        setCvData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
      },
      updateSettings: (key, value) => {
        setCvData(prev => ({ ...prev, settings: { ...prev.settings, [key]: value } }));
      },
      addItem: (key) => {
        const newItem = { id: Date.now() };
        if (key === 'experience') Object.assign(newItem, { company: '', position: '', startDate: '', endDate: '', description: '' });
        else if (key === 'education') Object.assign(newItem, { school: '', degree: '', startDate: '', endDate: '' });
        else if (key === 'skills') Object.assign(newItem, { name: '', level: 'Cơ bản' });
        else Object.assign(newItem, { name: '', description: '' });
        setCvData(prev => ({ ...prev, [key]: [...prev[key], newItem] }));
      },
      removeItem: (key, index) => {
        setCvData(prev => ({ ...prev, [key]: prev[key].filter((_, i) => i !== index) }));
      },
      updateItem: (key, index, e) => {
          const { name, value } = e.target;
          setCvData(prev => {
              const list = [...prev[key]];
              list[index] = { ...list[index], [name]: value };
              return { ...prev, [key]: list };
          });
      },
      handleImageUpload: async (e) => {
          const file = e.target.files[0];
          if (!file) return;
          if (id === 'guest') {
              const reader = new FileReader();
              reader.onloadend = () => setCvData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, avatar: reader.result } }));
              reader.readAsDataURL(file);
          } else {
              try {
                  const fileExt = file.name.split('.').pop();
                  const filePath = `cv-${Date.now()}.${fileExt}`;
                  const { error } = await supabase.storage.from('avatars').upload(filePath, file);
                  if (error) throw error;
                  const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
                  setCvData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, avatar: data.publicUrl } }));
              } catch (err) { alert(err.message); }
          }
      }
  };

  const saveCV = async () => {
    if (id === 'guest') {
      localStorage.setItem('guest_cv', JSON.stringify(cvData));
      localStorage.setItem('guest_cv_title', cvTitle); // Lưu title local
      alert("Đã lưu tạm!");
      return;
    }
    
    // 3. LƯU TITLE VÀO DB
    // Cần đảm bảo bảng 'resumes' trên Supabase đã có cột 'title'
    const { error } = await supabase
        .from('resumes')
        .update({ 
            content: cvData, 
            title: cvTitle, // Cập nhật cột title
            updated_at: new Date() 
        })
        .eq('id', id);

    if (error) alert(error.message); else alert("Lưu thành công!");
  };

  const togglePublicState = async () => {
     if (id === 'guest') return alert("Khách không thể chia sẻ link online.");
     const newValue = !isPublic;
     const { error } = await supabase.from('resumes').update({ is_public: newValue }).eq('id', id);
     if (!error) setIsPublic(newValue);
     return error;
  };

  // 4. TRẢ VỀ cvTitle VÀ HÀM setCvTitle
  return { cvData, cvTitle, setCvTitle, loading, isPublic, actions, saveCV, togglePublicState };
};