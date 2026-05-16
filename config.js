/**
 * Configuration Module
 * Handles API keys, company settings, and local storage
 */

const CONFIG = {
    GEMINI_API_ENDPOINT: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent',
    STORAGE_KEY_API: 'sales_assistant_api_key',
    STORAGE_KEY_COMPANY: 'sales_assistant_company',
    STORAGE_KEY_PROMPT: 'sales_assistant_custom_prompt',
};

// تحميل الإعدادات من Local Storage
function loadSettings() {
    const apiKey = localStorage.getItem(CONFIG.STORAGE_KEY_API);
    const companyName = localStorage.getItem(CONFIG.STORAGE_KEY_COMPANY) || 'شركة السلام';
    const customPrompt = localStorage.getItem(CONFIG.STORAGE_KEY_PROMPT) || '';

    if (apiKey) document.getElementById('api-key').value = apiKey;
    if (companyName) document.getElementById('company-name').value = companyName;
    if (customPrompt) document.getElementById('custom-prompt').value = customPrompt;
}

// حفظ الإعدادات في Local Storage
function saveSettings() {
    const apiKey = document.getElementById('api-key').value.trim();
    const companyName = document.getElementById('company-name').value.trim();
    const customPrompt = document.getElementById('custom-prompt').value.trim();

    if (!apiKey) {
        showAlert('الرجاء إدخال مفتاح API', 'error');
        return;
    }

    localStorage.setItem(CONFIG.STORAGE_KEY_API, apiKey);
    localStorage.setItem(CONFIG.STORAGE_KEY_COMPANY, companyName || 'شركة السلام');
    localStorage.setItem(CONFIG.STORAGE_KEY_PROMPT, customPrompt);

    showAlert('✅ تم حفظ الإعدادات بنجاح', 'success');
}

// الحصول على الإعدادات
function getSettings() {
    return {
        apiKey: localStorage.getItem(CONFIG.STORAGE_KEY_API),
        companyName: localStorage.getItem(CONFIG.STORAGE_KEY_COMPANY) || 'شركة السلام',
        customPrompt: localStorage.getItem(CONFIG.STORAGE_KEY_PROMPT) || ''
    };
}

// عرض رسائل التنبيه
function showAlert(message, type = 'info') {
    const alertDiv = document.getElementById('alert');
    alertDiv.textContent = message;
    alertDiv.className = `alert ${type}`;
    alertDiv.style.display = 'block';
    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 5000);
}

// تحميل الإعدادات عند بدء التطبيق
window.addEventListener('DOMContentLoaded', loadSettings);