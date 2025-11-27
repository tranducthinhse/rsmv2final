// src/components/EditProfileModal.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import toast from 'react-hot-toast'; // Dùng toast cho đẹp nếu đã cài, hoặc alert

export default function EditProfileModal({ session, onClose, onUpdate }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState(null);
  
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false); // State cho nút xóa

  // 1. Load data
  useEffect(() => {
    async function getProfile() {
      setLoading(true);
      const { user } = session;

      const { data } = await supabase
        .from('profiles')
        .select('full_name, phone_number, address, email, avatar_url')
        .eq('id', user.id)
        .single();

      if (data) {
        setFullName(data.full_name || '');
        setPhone(data.phone_number || '');
        setAddress(data.address || '');
        setEmail(data.email || session.user.email);
        setAvatarUrl(data.avatar_url);
      }
      setLoading(false);
    }
    getProfile();
  }, [session]);

  // 2. Upload Avatar
  const uploadAvatar = async (event) => {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('Bạn chưa chọn ảnh nào.');
      }

      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop().toLowerCase(); 
      const fileName = `${session.user.id}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      setAvatarUrl(data.publicUrl);

    } catch (error) {
      alert("Lỗi upload ảnh: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  // 3. Save Profile
  const updateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { user } = session;

    const updates = {
      id: user.id,
      full_name: fullName,
      phone_number: phone,
      address: address,
      email: email,
      avatar_url: avatarUrl,
      updated_at: new Date(),
    };

    const { error } = await supabase.from('profiles').upsert(updates);

    if (error) {
      alert("Lỗi lưu hồ sơ: " + error.message);
    } else {
      onUpdate();
      onClose();
    }
    setLoading(false);
  };

  // 4. FR-7.2: XÓA TÀI KHOẢN
  const handleDeleteAccount = async () => {
    const confirm1 = window.confirm("CẢNH BÁO: Hành động này sẽ xóa vĩnh viễn toàn bộ CV và dữ liệu của bạn?");
    if (!confirm1) return;

    const confirm2 = window.prompt("Nhập chữ 'DELETE' để xác nhận xóa:");
    if (confirm2 !== 'DELETE') return alert("Hủy bỏ xóa tài khoản.");

    setDeleting(true);
    try {
        // Gọi hàm RPC đã tạo trong SQL (Cách an toàn nhất để xóa auth user)
        const { error } = await supabase.rpc('delete_own_account');
        
        if (error) throw error;

        // Đăng xuất và reload trang
        await supabase.auth.signOut();
        window.location.href = '/'; 
        
    } catch (error) {
        console.error("Lỗi xóa:", error);
        // Fallback: Nếu chưa tạo hàm RPC, thử xóa thủ công bảng profiles
        // (Lưu ý: Cách này không xóa user login, chỉ xóa data)
        const { error: delError } = await supabase.from('profiles').delete().eq('id', session.user.id);
        if (delError) {
             alert("Lỗi xóa tài khoản: " + error.message);
        } else {
             await supabase.auth.signOut();
             window.location.reload();
        }
    } finally {
        setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center sticky top-0 z-10">
          <h3 className="text-lg font-bold text-gray-800">Chỉnh sửa hồ sơ</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        <div className="p-6 space-y-6">
            <form onSubmit={updateProfile} className="space-y-5">
            
            {/* Avatar Section */}
            <div className="flex flex-col items-center gap-3">
                <div className="relative group">
                {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md" />
                ) : (
                    <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-3xl border-4 border-white shadow-md">👤</div>
                )}
                {uploading && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white text-xs font-medium">Wait...</div>
                )}
                </div>
                
                <label className="cursor-pointer bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition shadow-sm">
                {uploading ? 'Đang xử lý...' : 'Thay ảnh đại diện'}
                <input type="file" className="hidden" accept="image/*" onChange={uploadAvatar} disabled={uploading} />
                </label>
            </div>

            {/* Inputs */}
            <div className="space-y-3">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Họ và Tên</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition" />
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                    <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ</label>
                    <input type="text" value={address} onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition" />
                </div>
                </div>
            </div>

            {/* Save Buttons */}
            <div className="flex justify-end gap-3 pt-2 pb-4 border-b border-gray-100">
                <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition">Hủy</button>
                <button type="submit" disabled={loading} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow-md disabled:opacity-70">
                {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                </button>
            </div>
            </form>

            {/* --- FR-7.2: KHU VỰC NGUY HIỂM --- */}
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 mt-4">
                <h4 className="text-red-700 font-bold text-sm mb-1">Khu vực nguy hiểm</h4>
                <p className="text-red-600 text-xs mb-3">Hành động này sẽ xóa vĩnh viễn tài khoản và tất cả CV của bạn. Không thể khôi phục.</p>
                <button 
                    type="button" 
                    onClick={handleDeleteAccount}
                    disabled={deleting}
                    className="w-full py-2 bg-white border border-red-300 text-red-600 rounded-lg text-sm font-bold hover:bg-red-600 hover:text-white transition"
                >
                    {deleting ? 'Đang xóa...' : 'Xóa tài khoản của tôi'}
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}