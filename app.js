/**
 * Main Application Module
 * Handles image upload, AI analysis, and result display
 */

const fileInput = document.getElementById('file-input');
const previewContainer = document.getElementById('preview-container');
const imagePreview = document.getElementById('image-preview');
const uploadSection = document.getElementById('upload-section');
const loadingPulse = document.getElementById('loading-pulse');
const resultSection = document.getElementById('result-section');
const resultText = document.getElementById('result-text');

let currentImageBase64 = '';

// معالج تحميل الصور
fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        // التحقق من نوع الملف
        if (!file.type.startsWith('image/')) {
            showAlert('الرجاء اختيار صورة صحيحة', 'error');
            return;
        }

        // التحقق من حجم الملف (5MB max)
        if (file.size > 5 * 1024 * 1024) {
            showAlert('حجم الصورة كبير جداً (الحد الأقصى 5MB)', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(event) {
            imagePreview.src = event.target.result;
            currentImageBase64 = event.target.result.split(',')[1]; // استخراج Base64
            uploadSection.style.display = 'none';
            previewContainer.style.display = 'block';
            resultSection.style.display = 'none';
            
            // تحليل الصورة
            analyzeImage();
        };
        reader.onerror = function() {
            showAlert('خطأ في قراءة الصورة', 'error');
        };
        reader.readAsDataURL(file);
    }
});

// تحليل الصورة باستخدام Google Gemini API
async function analyzeImage() {
    const settings = getSettings();

    if (!settings.apiKey) {
        showAlert('الرجاء إدخال مفتاح API أولاً في قسم الإعدادات', 'error');
        resultSection.style.display = 'none';
        previewContainer.style.display = 'none';
        uploadSection.style.display = 'block';
        return;
    }

    loadingPulse.style.display = 'block';
    resultSection.style.display = 'none';

    try {
        // بناء الـ Prompt
        const systemPrompt = buildPrompt(settings);

        const response = await fetch(
            `${CONFIG.GEMINI_API_ENDPOINT}?key=${settings.apiKey}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: systemPrompt
                                },
                                {
                                    inline_data: {
                                        mime_type: 'image/jpeg',
                                        data: currentImageBase64
                                    }
                                }
                            ]
                        }
                    ]
                })
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'خطأ في API');
        }

        const data = await response.json();
        const generatedText = data.candidates[0].content.parts[0].text;

        loadingPulse.style.display = 'none';
        resultSection.style.display = 'block';
        resultText.innerText = generatedText;

        showAlert('✅ تم تحليل الصورة بنجاح', 'success');
    } catch (error) {
        loadingPulse.style.display = 'none';
        console.error('خطأ في التحليل:', error);
        showAlert(`خطأ: ${error.message}`, 'error');
        previewContainer.style.display = 'none';
        uploadSection.style.display = 'block';
    }
}

// بناء الـ Prompt للـ AI
function buildPrompt(settings) {
    const basePrompt = `أنت مساعد متخصص في المبيعات والتسويق لـ ${settings.companyName}.

قم بتحليل الصورة المرفوعة (منتج إلكترومنزلي) وأنشئ:

1️⃣ **التوصيف التقني الدقيق** (Technical Specifications):
   - نوع وفئة المنتج
   - الخصائص والمواصفات الفنية
   - كفاءة الأداء والطاقة
   - الحجم والوزن

2️⃣ **الوصف التسويقي الفخم** (Premium Copywriting):
   - وصف إقناعي يجذب المشتري
   - أبرز المميزات والفوائد
   - رسالة عاطفية تتناسب مع العائلة العربية

3️⃣ **الإعلان الجاهز للنشر** (Social Media Advertisement):
   - منشور إعلاني جذاب
   - هاشتاجات مناسبة
   - دعوة واضحة للشراء بالتقسيط
   - ذكر عنوان الفرع والتواصل

استخدم نفس أسلوب الكتابة والعناصر المرئية الموجودة في المثال المرفق.
تأكد من أن النص متكامل وجاهز للنسخ والاستخدام المباشر.

${settings.customPrompt ? '\nتعليمات إضافية: ' + settings.customPrompt : ''}`;

    return basePrompt;
}

// نسخ النص إلى الحافظة
function copyText() {
    navigator.clipboard.writeText(resultText.innerText).then(() => {
        showAlert('✅ تم نسخ التقرير بنجاح إلى الحافظة!', 'success');
    }).catch(() => {
        showAlert('خطأ في النسخ', 'error');
    });
}

// إرسال النص عبر WhatsApp
function shareWhatsApp() {
    const textToShare = resultText.innerText;
    if (!textToShare) {
        showAlert('لا يوجد نص للمشاركة', 'error');
        return;
    }
    const encodedText = encodeURIComponent(textToShare);
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`, '_blank');
}

// إعادة تعيين التطبيق
function resetApp() {
    fileInput.value = '';
    currentImageBase64 = '';
    uploadSection.style.display = 'block';
    previewContainer.style.display = 'none';
    resultSection.style.display = 'none';
    loadingPulse.style.display = 'none';
    resultText.innerText = '';
}