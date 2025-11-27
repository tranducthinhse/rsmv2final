// src/components/PreviewPanel.jsx
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function PreviewPanel({ cvData }) {
  // 1. XỬ LÝ AN TOÀN DỮ LIỆU (FIX LỖI CRASH)
  // Nếu cvData bị null hoặc thiếu mảng, tự động điền mảng rỗng []
  const safeData = {
    settings: cvData?.settings || {},
    personalInfo: cvData?.personalInfo || {},
    experience: Array.isArray(cvData?.experience) ? cvData.experience : [],
    education: Array.isArray(cvData?.education) ? cvData.education : [],
    skills: Array.isArray(cvData?.skills) ? cvData.skills : [],
    projects: Array.isArray(cvData?.projects) ? cvData.projects : [],
    certifications: Array.isArray(cvData?.certifications) ? cvData.certifications : [],
    activities: Array.isArray(cvData?.activities) ? cvData.activities : [],
  };

  const { settings, personalInfo } = safeData;
  
  // Cấu hình Theme
  const theme = {
    color: settings.color || '#0f172a',
    font: settings.font || 'Inter, sans-serif',
  };

  // --- HELPER COMPONENTS ---
  const ContactItem = ({ icon: Icon, value, isLink }) => {
    if (!value) return null;
    return (
      <div className="flex items-center gap-2 text-[13px] mb-1 break-all"> 
        {Icon && <Icon size={14} className="opacity-70 shrink-0" />}
        {isLink ? (
            <a href={value} target="_blank" rel="noreferrer" className="hover:underline">{value}</a>
        ) : (
            <span>{value}</span>
        )}
      </div>
    );
  };

  // --- 1. TEMPLATE EXECUTIVE ---
  const ExecutiveTemplate = () => (
    <div className="flex h-full bg-white">
      <div className="w-[32%] text-white p-8 flex flex-col gap-8 shrink-0" style={{ backgroundColor: theme.color }}>
        <div className="flex flex-col items-center text-center">
           <div className="w-28 h-28 rounded-full bg-white/20 border-4 border-white/50 mb-4 overflow-hidden flex items-center justify-center shrink-0">
             {personalInfo.avatar ? (
               <img src={personalInfo.avatar} alt="Avatar" className="w-full h-full object-cover" />
             ) : (
               <span className="text-4xl font-bold text-white/80">{personalInfo.fullName?.[0] || 'U'}</span>
             )}
           </div>
           <h3 className="font-bold uppercase tracking-widest text-sm opacity-90 border-b border-white/30 pb-1 mb-4 w-full text-center">Liên hệ</h3>
           <div className="flex flex-col gap-2 w-full text-white/90">
             <ContactItem icon={Mail} value={personalInfo.email} />
             <ContactItem icon={Phone} value={personalInfo.phone} />
             <ContactItem icon={MapPin} value={personalInfo.address} />
           </div>
        </div>

        {/* Dùng safeData để đảm bảo không crash */}
        {safeData.skills.length > 0 && (
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm opacity-90 border-b border-white/30 pb-1 mb-4">Kỹ năng</h3>
            <div className="flex flex-wrap gap-2">
              {safeData.skills.map(skill => (
                <span key={skill.id} className="bg-white/20 px-2 py-1 rounded text-[12px] font-medium break-words">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {safeData.education.length > 0 && (
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm opacity-90 border-b border-white/30 pb-1 mb-4">Học vấn</h3>
            <div className="space-y-4">
              {safeData.education.map(edu => (
                <div key={edu.id}>
                  <div className="font-bold text-sm break-words">{edu.degree}</div>
                  <div className="text-[12px] opacity-80 break-words">{edu.school}</div>
                  <div className="text-[11px] opacity-60 italic">{edu.startDate} - {edu.endDate}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="w-[68%] p-10 text-slate-800">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold uppercase tracking-tight text-slate-900 mb-2 break-words leading-tight" style={{ color: theme.color }}>
            {personalInfo.fullName || 'HỌ VÀ TÊN'}
          </h1>
          <p className="text-xl font-medium text-slate-500 uppercase tracking-wide break-words">
            {personalInfo.jobTitle || 'CHỨC DANH'}
          </p>
          {personalInfo.summary && (
            <div className="mt-6 text-sm text-slate-600 leading-relaxed border-l-4 pl-4 whitespace-pre-wrap break-words" style={{ borderColor: theme.color }}>
              {personalInfo.summary}
            </div>
          )}
        </header>

        <div className="space-y-8">
          {safeData.experience.length > 0 && (
            <section>
              <h3 className="text-lg font-bold uppercase tracking-wider border-b-2 pb-2 mb-5" style={{ color: theme.color, borderColor: 'rgba(0,0,0,0.1)' }}>Kinh nghiệm</h3>
              <div className="space-y-6">
                {safeData.experience.map(exp => (
                  <div key={exp.id} className="relative pl-4 border-l-2 border-slate-200">
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 border-white" style={{ backgroundColor: theme.color }}></div>
                    <div className="flex justify-between items-baseline mb-1 flex-wrap">
                      <h4 className="font-bold text-slate-900 text-base break-words">{exp.position}</h4>
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded whitespace-nowrap">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <div className="text-sm font-semibold mb-2 break-words" style={{ color: theme.color }}>{exp.company}</div>
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap break-words">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {safeData.projects.length > 0 && (
            <section>
              <h3 className="text-lg font-bold uppercase tracking-wider border-b-2 pb-2 mb-5" style={{ color: theme.color, borderColor: 'rgba(0,0,0,0.1)' }}>Dự án</h3>
              <div className="grid grid-cols-1 gap-4">
                {safeData.projects.map(proj => (
                  <div key={proj.id} className="bg-slate-50 p-4 rounded border border-slate-100">
                    <div className="flex justify-between items-center mb-2 flex-wrap">
                      <h4 className="font-bold text-slate-900 text-sm break-words">{proj.name}</h4>
                      {proj.link && <a href={proj.link} className="text-xs text-blue-600 italic underline break-all" target="_blank" rel="noreferrer">{proj.link}</a>}
                    </div>
                    <p className="text-sm text-slate-600 whitespace-pre-wrap break-words">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );

  // --- 2. TEMPLATE ELEGANT ---
  const ElegantTemplate = () => (
    <div className="h-full bg-white p-12 text-slate-800 relative">
      <div className="absolute top-4 left-4 right-4 bottom-4 border border-slate-200 pointer-events-none"></div>
      <header className="text-center mb-10 relative z-10">
        <h1 className="text-5xl font-serif font-bold text-slate-900 mb-3 tracking-tight capitalize break-words">{personalInfo.fullName?.toLowerCase() || 'họ và tên'}</h1>
        <p className="text-sm font-bold uppercase tracking-[0.2em] mb-6 break-words" style={{ color: theme.color }}>{personalInfo.jobTitle}</p>
        <div className="flex justify-center items-center flex-wrap gap-4 text-sm text-slate-500 font-medium border-t border-b border-slate-100 py-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span className="hidden sm:inline">•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-10 relative z-10">
        {personalInfo.summary && (
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm italic text-slate-600 leading-relaxed font-serif break-words whitespace-pre-wrap">"{personalInfo.summary}"</p>
          </div>
        )}

        {safeData.experience.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] flex-1 bg-slate-200"></div>
              <h3 className="font-serif font-bold text-xl text-slate-900 uppercase tracking-widest whitespace-nowrap">Kinh nghiệm</h3>
              <div className="h-[1px] flex-1 bg-slate-200"></div>
            </div>
            <div className="space-y-8">
              {safeData.experience.map(exp => (
                <div key={exp.id} className="grid grid-cols-12 gap-4">
                  <div className="col-span-3 text-right">
                    <span className="block text-sm font-bold text-slate-900">{exp.startDate}</span>
                    <span className="block text-xs text-slate-500 italic">{exp.endDate ? `— ${exp.endDate}` : ''}</span>
                  </div>
                  <div className="col-span-9 border-l border-slate-200 pl-6">
                    <h4 className="font-bold text-lg text-slate-900 font-serif break-words">{exp.position}</h4>
                    <div className="text-sm font-semibold uppercase tracking-wide mb-2" style={{ color: theme.color }}>{exp.company}</div>
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap break-words">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-12">
           {safeData.education.length > 0 && (
             <section>
               <h3 className="font-serif font-bold text-lg border-b border-slate-900 pb-2 mb-4 text-slate-900 uppercase tracking-wider">Học vấn</h3>
               {safeData.education.map(edu => (
                 <div key={edu.id} className="mb-4">
                   <div className="font-bold text-base">{edu.school}</div>
                   <div className="text-sm italic text-slate-600">{edu.degree}</div>
                   <div className="text-xs text-slate-400 mt-1">{edu.startDate} - {edu.endDate}</div>
                 </div>
               ))}
             </section>
           )}

           {safeData.skills.length > 0 && (
             <section>
               <h3 className="font-serif font-bold text-lg border-b border-slate-900 pb-2 mb-4 text-slate-900 uppercase tracking-wider">Kỹ năng</h3>
               <div className="grid grid-cols-2 gap-2 text-sm">
                 {safeData.skills.map(skill => (
                   <div key={skill.id} className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: theme.color }}></div>
                     <span>{skill.name}</span>
                   </div>
                 ))}
               </div>
             </section>
           )}
        </div>
      </div>
    </div>
  );

  // --- 3. TEMPLATE GRID ---
  const GridTemplate = () => (
    <div className="h-full bg-white p-8 text-slate-800">
      <header className="flex justify-between items-start mb-8 pb-8 border-b-2 border-slate-100 gap-8">
        <div className="flex-1">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-2 tracking-tighter break-words">{personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-xl font-medium break-words" style={{ color: theme.color }}>{personalInfo.jobTitle}</p>
        </div>
        <div className="text-right space-y-1 text-sm font-medium text-slate-500 shrink-0">
          {personalInfo.email && <div className="flex items-center justify-end gap-2"><Mail size={14}/> {personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center justify-end gap-2"><Phone size={14}/> {personalInfo.phone}</div>}
          {personalInfo.address && <div className="flex items-center justify-end gap-2"><MapPin size={14}/> {personalInfo.address}</div>}
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 space-y-8">
          {personalInfo.summary && (
            <section>
              <h3 className="font-black text-sm uppercase mb-3 flex items-center gap-2 text-slate-400">
                <span className="w-6 h-1 bg-slate-900 rounded-full"></span> Giới thiệu
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-wrap break-words">{personalInfo.summary}</p>
            </section>
          )}
          {safeData.experience.length > 0 && (
            <section>
              <h3 className="font-black text-sm uppercase mb-4 flex items-center gap-2 text-slate-400">
                <span className="w-6 h-1 bg-slate-900 rounded-full"></span> Kinh nghiệm
              </h3>
              <div className="space-y-6">
                {safeData.experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-lg text-slate-900 break-words">{exp.position}</h4>
                      <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded whitespace-nowrap">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <div className="text-sm font-bold mb-2" style={{ color: theme.color }}>{exp.company}</div>
                    <p className="text-sm text-slate-600 whitespace-pre-wrap break-words">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          
          {safeData.projects.length > 0 && (
            <section>
              <h3 className="font-black text-sm uppercase mb-4 flex items-center gap-2 text-slate-400">
                <span className="w-6 h-1 bg-slate-900 rounded-full"></span> Dự án
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {safeData.projects.map(proj => (
                  <div key={proj.id} className="bg-slate-50 p-3 rounded border border-slate-100">
                    <h4 className="font-bold text-sm text-slate-900">{proj.name}</h4>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-3">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-4 space-y-8">
          {safeData.skills.length > 0 && (
            <section className="bg-slate-50 p-5 rounded-xl border border-slate-100">
              <h3 className="font-bold text-sm uppercase mb-4 text-slate-900">Kỹ năng</h3>
              <div className="flex flex-wrap gap-2">
                {safeData.skills.map(skill => (
                  <span key={skill.id} className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs font-bold text-slate-700 shadow-sm w-full text-center break-words">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {safeData.education.length > 0 && (
            <section>
              <h3 className="font-bold text-sm uppercase mb-4 text-slate-900 px-2">Học vấn</h3>
              <div className="space-y-4">
                {safeData.education.map(edu => (
                  <div key={edu.id} className="border-l-2 border-slate-200 pl-4 ml-2">
                    <div className="font-bold text-sm text-slate-900 break-words">{edu.school}</div>
                    <div className="text-xs text-slate-500 mb-1 whitespace-nowrap">{edu.startDate} - {edu.endDate}</div>
                    <div className="text-xs font-medium" style={{ color: theme.color }}>{edu.degree}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );

  const renderTemplate = () => {
    switch (settings.template) {
      case 'classic': return <ElegantTemplate />;
      case 'minimalist': return <GridTemplate />;
      default: return <ExecutiveTemplate />;
    }
  };

  return (
    <div className="flex-1 bg-slate-200/80 p-4 md:p-8 overflow-y-auto flex justify-center items-start h-full">
      <div 
        className="w-[210mm] min-h-[297mm] bg-white shadow-2xl box-border relative transition-transform origin-top scale-[0.6] sm:scale-[0.7] md:scale-[0.85] xl:scale-100"
        style={{ 
            fontFamily: theme.font,
            printColorAdjust: 'exact', 
            WebkitPrintColorAdjust: 'exact' 
        }}
      >
        {renderTemplate()}
      </div>
    </div>
  );
}