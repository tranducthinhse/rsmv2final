import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error("Chưa cấu hình VITE_GEMINI_API_KEY trong file .env");
}

const genAI = new GoogleGenerativeAI(API_KEY);

// Sử dụng model gemini-1.5-flash (Nhanh, Rẻ, Hỗ trợ JSON tốt)
const MODEL_NAME = "gemini-2.0-flash";

const model = genAI.getGenerativeModel({ 
  model: MODEL_NAME 
});

// --- 1. FR-5.1: Gợi ý Kỹ năng & Mô tả (Nâng cao) ---
// Cải tiến: Phân loại rõ Kỹ năng Cứng/Mềm và gợi ý cả Mục tiêu nghề nghiệp
export const generateSuggestions = async (keyword) => {
  try {
    const prompt = `
      Đóng vai một Chuyên gia Tuyển dụng cấp cao (Senior Recruiter). 
      Tôi đang viết CV cho vị trí: "${keyword}".
      
      Hãy gợi ý nội dung chi tiết bằng tiếng Việt:
      
      1. 🎯 **Mục tiêu nghề nghiệp (Professional Summary):**
         - Viết 1 đoạn văn ngắn (2-3 câu) ấn tượng, thể hiện tham vọng và kinh nghiệm.
      
      2. 🛠 **Kỹ năng chuyên môn (Hard Skills):**
         - Liệt kê 5-7 từ khóa kỹ thuật quan trọng nhất cho vị trí này (để tối ưu ATS).
      
      3. 🤝 **Kỹ năng mềm (Soft Skills):**
         - Liệt kê 3-5 kỹ năng làm việc cần thiết.
      
      4. 📝 **Kinh nghiệm làm việc (Achievement-based Bullet points):**
         - Viết 3 mẫu mô tả công việc tập trung vào thành tựu (sử dụng số liệu nếu có thể).
         - Bắt đầu bằng động từ mạnh (Ví dụ: "Tối ưu hóa...", "Dẫn dắt...", "Tăng trưởng...").

      Trình bày rõ ràng, sử dụng gạch đầu dòng và in đậm các tiêu đề.
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("AI Suggest Error:", error);
    return "Lỗi kết nối AI (" + error.message + "). Vui lòng kiểm tra lại.";
  }
};

// --- 2. FR-5.2: Review & Sửa lỗi (Nâng cao) ---
// Cải tiến: Cung cấp phiên bản đã sửa và giải thích lý do tại sao
export const reviewContent = async (text) => {
  try {
    const prompt = `
      Đóng vai một Biên tập viên CV chuyên nghiệp. Hãy phân tích đoạn văn bản sau trong CV:
      "${text}"
      
      Hãy trả về kết quả theo cấu trúc sau:
      
      ✅ **Phiên bản đã tối ưu:**
      (Viết lại đoạn văn trên sao cho chuyên nghiệp, súc tích, sử dụng từ ngữ hành động mạnh mẽ, loại bỏ câu bị động).

      🔍 **Phân tích chi tiết:**
      - **Lỗi phát hiện:** (Liệt kê lỗi chính tả, ngữ pháp, hoặc dùng từ sai nếu có).
      - **Lời khuyên:** (Tại sao phiên bản mới lại tốt hơn? Ví dụ: "Đã thay thế từ thụ động bằng động từ mạnh...").
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("AI Review Error:", error);
    return "Không thể phân tích nội dung lúc này (" + error.message + ")";
  }
};

// --- 3. FR-5.3: Chấm điểm CV (Nâng cao - ATS Standard) ---
// Cải tiến: Đánh giá dựa trên tiêu chuẩn ATS (Impact, Keywords, Format)
export const scoreCV = async (cvData) => {
  try {
    const jsonModel = genAI.getGenerativeModel({ 
        model: MODEL_NAME,
        generationConfig: { responseMimeType: "application/json" } 
    });

    const simpleData = {
      targetJob: cvData.personalInfo.jobTitle,
      summary: cvData.personalInfo.summary,
      experience: cvData.experience.map(e => `${e.position} at ${e.company}: ${e.description}`),
      skills: cvData.skills.map(s => s.name)
    };

    const cvString = JSON.stringify(simpleData);
    
    const prompt = `
      Bạn là một hệ thống ATS (Applicant Tracking System) và chuyên gia nhân sự. 
      Hãy đánh giá CV dưới đây cho vị trí mục tiêu: "${simpleData.targetJob}".
      
      Dữ liệu CV: ${cvString}
      
      Hãy trả về kết quả JSON với cấu trúc:
      {
        "score": number (0-100),
        "summary": "string (Nhận xét tổng quan 1 câu)",
        "pros": ["string", "string"],
        "cons": ["string", "string"],
        "suggestion": "string (Lời khuyên cụ thể nhất để tăng điểm số)"
      }

      Tiêu chí chấm điểm:
      - **Keywords:** Có chứa từ khóa liên quan đến "${simpleData.targetJob}" không?
      - **Impact:** Phần kinh nghiệm có số liệu định lượng (Quantitative results) không?
      - **Clarity:** Nội dung có rõ ràng, ngắn gọn không?
    `;

    const result = await jsonModel.generateContent(prompt);
    const response = await result.response;
    const jsonText = response.text();
    const data = JSON.parse(jsonText);

    // Format kết quả Markdown để hiển thị trên Modal hiện tại
    return `
**Điểm số ATS:** ${data.score}/100

**Đánh giá tổng quan:**
${data.summary}

**✅ Điểm mạnh (Pros):**
${data.pros.map(p => `- ${p}`).join('\n')}

**⚠️ Cần cải thiện (Cons):**
${data.cons.map(c => `- ${c}`).join('\n')}

**💡 Chiến lược cải thiện:**
${data.suggestion}
    `;

  } catch (error) {
    console.error("AI Score Error:", error);
    return "Lỗi khi chấm điểm (" + error.message + "). Vui lòng thử lại sau.";
  }
};