// src/hooks/useRealtime.js
import { useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import toast from 'react-hot-toast';

export const useRealtimeNotifications = (userId, setNotifications) => {
  useEffect(() => {
    if (!userId) return;

    // Tạo kênh lắng nghe
    const channel = supabase
      .channel('realtime:public:notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT', // Chỉ nghe khi có thông báo MỚI chèn vào
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`, // Chỉ nghe thông báo của chính mình
        },
        (payload) => {
          // 1. Cập nhật State danh sách
          const newNotif = payload.new;
          setNotifications((prev) => [newNotif, ...prev]);

          // 2. Hiển thị Popup (Toast) đẹp mắt
          toast(newNotif.content, {
            icon: '🔔',
            duration: 5000,
            style: {
              border: '1px solid #3b82f6',
              padding: '16px',
              color: '#1e293b',
            },
          });
          
          // 3. (Optional) Phát âm thanh
          // const audio = new Audio('/notification-sound.mp3');
          // audio.play();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, setNotifications]);
};