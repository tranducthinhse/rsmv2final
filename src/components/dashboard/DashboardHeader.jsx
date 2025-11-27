import React, { useState } from 'react';
import { Bell, BookOpen, X } from 'lucide-react';

export default function DashboardHeader({ 
  userProfile, session, isGuest, displayName, 
  notifications, onMarkRead, onLogout, onOpenProfile, onOpenGuide 
}) {
  const [showNotif, setShowNotif] = useState(false);
  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">📄</span>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight hidden sm:block">Resume Builder</h1>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-6">
          {/* Guide Button */}
          <button onClick={onOpenGuide} className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition bg-slate-50 px-3 py-1.5 rounded-full hover:bg-blue-50">
            <BookOpen size={16} /> <span>Cẩm nang</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button onClick={() => setShowNotif(!showNotif)} className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition">
              <Bell size={20} />
              {unreadCount > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>}
            </button>
            
            {showNotif && (
              <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 z-50">
                <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <h3 className="font-semibold text-sm text-slate-700">Thông báo</h3>
                  <button onClick={() => setShowNotif(false)} className="text-slate-400 hover:text-slate-600"><X size={16}/></button>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-center text-xs text-slate-400 py-4">Chưa có thông báo nào.</p>
                  ) : (
                    notifications.map(notif => (
                      <div key={notif.id} onClick={() => onMarkRead(notif.id)} className={`p-3 border-b border-slate-50 text-sm cursor-pointer hover:bg-slate-50 ${!notif.is_read ? 'bg-blue-50/30' : ''}`}>
                        <p className={`text-slate-800 ${!notif.is_read ? 'font-semibold' : ''}`}>{notif.content}</p>
                        <span className="text-[10px] text-slate-400">
                           {new Date(notif.created_at).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-[1px] bg-slate-200 mx-1"></div>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            {isGuest ? (
               <div className="w-9 h-9 rounded-full bg-slate-400 text-white flex items-center justify-center font-bold text-sm">G</div>
            ) : (
               userProfile?.avatar_url ? <img src={userProfile.avatar_url} alt="Avatar" className="w-9 h-9 rounded-full object-cover border border-slate-200" /> 
               : <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">{displayName?.charAt(0).toUpperCase()}</div>
            )}
            <div className="text-right hidden sm:block">
              <div className="font-bold text-xs text-slate-700">{displayName}</div>
              {!isGuest && <button onClick={onOpenProfile} className="text-[10px] text-blue-600 hover:underline">Sửa hồ sơ</button>}
            </div>
          </div>
          
          <button onClick={onLogout} className="text-slate-500 hover:text-red-600 text-xs font-medium border border-slate-200 hover:border-red-200 px-3 py-1.5 rounded transition hidden sm:block">
            {isGuest ? 'Thoát' : 'Đăng xuất'}
          </button>
        </div>
      </div>
    </header>
  );
}