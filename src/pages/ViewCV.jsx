// src/pages/ViewCV.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import PreviewPanel from '../components/PreviewPanel';
import { Download, AlertCircle } from 'lucide-react';

export default function ViewCV() {
  const { id } = useParams();
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCV = async () => {
      // Lấy CV với điều kiện ID khớp (RLS sẽ tự lọc is_public = true)
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('id', id)
        .single();

      if (error || !data) {
        setError("CV này không tồn tại hoặc đang ở chế độ riêng tư.");
      } else {
        setCvData(data.content);
      }
      setLoading(false);
    };

    fetchCV();
  }, [id]);

  if (loading) return <div className="flex h-screen items-center justify-center text-slate-500">Đang tải CV...</div>;

  if (error) return (
    <div className="flex h-screen items-center justify-center flex-col gap-4 text-slate-600">
      <AlertCircle size={48} className="text-red-400" />
      <p>{error}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-8">
      {/* Header nhỏ cho người xem */}
      <div className="w-full max-w-[210mm] flex justify-between items-center mb-6 px-4 md:px-0">
        <h1 className="font-bold text-slate-700">CV Preview</h1>
        <button 
          onClick={() => window.print()} // Dùng trình in mặc định của trình duyệt
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow hover:bg-blue-700 transition"
        >
          <Download size={16} /> Tải PDF
        </button>
      </div>

      {/* Hiển thị CV */}
      <div className="shadow-2xl">
        <PreviewPanel cvData={cvData} />
      </div>
    </div>
  );
}