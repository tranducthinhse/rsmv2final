import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { Toaster } from 'react-hot-toast'; // Đã import

// Import các components con
import DashboardHeader from '../components/dashboard/DashboardHeader';
import CVGrid from '../components/dashboard/CVGrid';
import CompareActionBar from '../components/dashboard/CompareActionBar';
import EditProfileModal from '../components/EditProfileModal';
import CompareModal from '../components/CompareModal';
import GuideModal from '../components/dashboard/GuideModal';
import { useRealtimeNotifications } from '../hooks/useRealtime'; // Đã import

export default function Dashboard({ session, isGuest }) {
  const navigate = useNavigate();
  
  // --- STATE DỮ LIỆU ---
  const [userProfile, setUserProfile] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- STATE UI (MODAL & ACTION) ---
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]); 

  const displayName = isGuest ? "Khách tham quan" : (userProfile?.full_name || session?.user?.email);

  // --- 0. KÍCH HOẠT REALTIME (QUAN TRỌNG) ---
  // Bạn thiếu dòng này trong code trước
  useRealtimeNotifications(session?.user?.id, setNotifications); // <--- BỔ SUNG 1

  // --- 1. LOGIC FETCH DATA ---
  const fetchData = async () => {
    if (isGuest) {
      const saved = localStorage.getItem('guest_cv');
      if (saved) {
        setResumes([{ 
          id: 'guest', title: 'CV Khách (Lưu tạm)', 
          content: JSON.parse(saved), updated_at: new Date() 
        }]);
      } else {
        setResumes([]);
      }
      setLoading(false);
      return;
    }
    
    const userId = session.user.id;
    try {
      const [profileReq, cvReq, notifReq] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', userId).single(),
        supabase.from('resumes').select('*').eq('user_id', userId).order('updated_at', { ascending: false }),
        supabase.from('notifications').select('*').eq('user_id', userId).order('created_at', { ascending: false })
      ]);

      if (profileReq.data) setUserProfile(profileReq.data);
      if (cvReq.data) setResumes(cvReq.data);
      if (notifReq.data && notifReq.data.length > 0) setNotifications(notifReq.data);

    } catch (error) {
      console.error("Lỗi tải dữ liệu:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [session, isGuest]);

  // --- 2. CÁC HÀM XỬ LÝ SỰ KIỆN ---
  const handleCreateCV = async () => {
    if (isGuest) { navigate('/editor/guest'); return; }
    const { data, error } = await supabase
        .from('resumes')
        .insert([{ 
            user_id: session.user.id, 
            title: 'CV Mới', 
            content: {},      
            settings: {},     
            is_public: false  
        }])
        .select();
    
    if (error) {
        console.error("Lỗi tạo CV:", error.message);
        alert("Không thể tạo CV mới: " + error.message);
    } else if (data) {
        navigate(`/editor/${data[0].id}`);
    }
  };

  const handleDuplicate = async (e, cv) => {
    e.stopPropagation();
    if (isGuest) return alert("Khách không thể nhân bản.");
    if (!window.confirm(`Bạn muốn nhân bản "${cv.title}"?`)) return;

    const { data, error } = await supabase
      .from('resumes')
      .insert([{
        user_id: session.user.id,
        title: `${cv.title} (Copy)`,
        content: cv.content,
        settings: cv.settings || {},
        is_public: false
      }])
      .select();

    if (error) alert("Lỗi: " + error.message);
    else setResumes([data[0], ...resumes]);
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (isGuest) {
        localStorage.removeItem('guest_cv');
        setResumes([]);
        return;
    }
    if (!window.confirm("Bạn chắc chắn muốn xóa CV này?")) return;

    const { error } = await supabase.from('resumes').delete().eq('id', id);
    if (!error) setResumes(resumes.filter(cv => cv.id !== id));
  };

  const handleMarkRead = async (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    if (!isGuest) await supabase.from('notifications').update({ is_read: true }).eq('id', id);
  };

  const toggleSelect = (e, id) => {
    e.stopPropagation();
    if (selectedIds.includes(id)) {
        setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
        if (selectedIds.length >= 2) return alert("Chỉ được so sánh tối đa 2 CV cùng lúc!");
        setSelectedIds([...selectedIds, id]);
    }
  };

  const handleLogout = async () => {
    if (!isGuest) await supabase.auth.signOut();
    localStorage.clear();
    window.location.reload();
  };

  const getCompareData = () => {
      const cv1 = resumes.find(r => r.id === selectedIds[0]);
      const cv2 = resumes.find(r => r.id === selectedIds[1]);
      return { cv1, cv2 };
  };

  // --- 3. RENDER ---
  if (loading) return <div className="flex h-screen items-center justify-center text-slate-500">Đang tải dữ liệu...</div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      
      {/* 4. TOASTER UI (Để hiện popup thông báo đẹp) */}
      <Toaster position="top-right" /> {/* <--- BỔ SUNG 2 */}

      <DashboardHeader 
        userProfile={userProfile} session={session} isGuest={isGuest} displayName={displayName}
        notifications={notifications} onMarkRead={handleMarkRead}
        onLogout={handleLogout} 
        onOpenProfile={() => setShowProfileModal(true)}
        onOpenGuide={() => setShowGuide(true)}
      />

      <main className="max-w-7xl mx-auto py-10 px-4">
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Danh sách CV</h2>
            <p className="text-sm text-slate-500 mt-1">Quản lý, nhân bản và so sánh các phiên bản CV của bạn.</p>
        </div>
        
        <CVGrid 
            resumes={resumes} isGuest={isGuest} selectedIds={selectedIds}
            onCreate={handleCreateCV}
            onNavigate={(id) => navigate(`/editor/${id}`)}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
            onToggleSelect={toggleSelect}
        />
      </main>

      <CompareActionBar 
        selectedCount={selectedIds.length} 
        onCompare={() => setShowCompare(true)} 
        onCancel={() => setSelectedIds([])} 
      />

      {showProfileModal && !isGuest && (
        <EditProfileModal session={session} onClose={() => setShowProfileModal(false)} onUpdate={fetchData} />
      )}

      {showCompare && (
        <CompareModal 
            cv1={getCompareData().cv1} 
            cv2={getCompareData().cv2} 
            onClose={() => { setShowCompare(false); setSelectedIds([]); }} 
        />
      )}

      {showGuide && <GuideModal onClose={() => setShowGuide(false)} />}
      
    </div>
  );
}