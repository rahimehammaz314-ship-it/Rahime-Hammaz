# 🤝 المساهمة في المشروع

شكراً لاهتمامك بالمساهمة في تحسين مساعد المبيعات الذكي!

## 📋 قواعد المساهمة

### 1. قبل البدء
- افتح issue أولاً لمناقشة الفكرة
- تأكد أنها ليست مكررة
- انتظر الموافقة من الفريق

### 2. خطوات المساهمة

```bash
# 1. Fork المستودع
Click "Fork" on GitHub

# 2. Clone نسختك
git clone https://github.com/YOUR_USERNAME/Rahime-Hammaz.git
cd Rahime-Hammaz

# 3. أنشئ branch جديد
git checkout -b feature/description-of-feature

# 4. قم بالتعديلات
# اكتب كود نظيف وموثق

# 5. اختبر التغييرات
# تأكد أن التطبيق يعمل بدون أخطاء

# 6. Commit التغييرات
git add .
git commit -m "feat: وصف واضح للتغيير"

# 7. Push للـ branch
git push origin feature/description-of-feature

# 8. افتح Pull Request
# اشرح التغييرات بوضوح
```

### 3. معايير الكود

#### JavaScript
```javascript
// استخدم أسماء واضحة
function analyzeProductImage() { }

// أضف تعليقات
// تنسيق الصورة
const base64Image = event.target.result.split(',')[1];

// استخدم const/let بدلاً من var
const apiKey = localStorage.getItem('key');

// أضف معالجة الأخطاء
try {
    // code
} catch (error) {
    console.error('Error:', error);
}
```

#### HTML
```html
<!-- استخدم semantic HTML -->
<section class="upload-section">
    <input type="file" accept="image/*" aria-label="Upload image">
</section>

<!-- أضف aria-labels للوصولية -->
<button aria-label="Reset application">Reset</button>
```

#### CSS
```css
/* استخدم CSS variables -->
:root {
    --primary-color: #0d2c54;
}

/* تجنب البادئات الطويلة -->
.btn-primary { }

/* رتب الخصائص بشكل منطقي -->
.container {
    display: flex;
    width: 100%;
    color: var(--text-color);
}
```

### 4. رسائل Commit

استخدم الصيغة الموحدة:

```
type(scope): الوصف القصير

الوصف التفصيلي (اختياري)

Closes #issue-number
```

**Types:**
- `feat:` ميزة جديدة
- `fix:` إصلاح خطأ
- `docs:` توثيق
- `style:` تنسيق بدون تغيير وظيفة
- `refactor:` إعادة هيكلة
- `perf:` تحسين الأداء
- `test:` إضافة اختبارات

**أمثلة:**
```
feat(api): إضافة تكامل مع API جديد
fix(upload): إصلاح مشكلة حجم الصورة
docs: تحديث README بأمثلة جديدة
```

### 5. اختبار التطبيق

قبل فتح PR، اختبر:

- [ ] التطبيق يعمل بدون أخطاء console
- [ ] الصور تُرفع بنجاح
- [ ] API يعمل بشكل صحيح
- [ ] الواجهة متجاوبة على الأجهزة المختلفة
- [ ] WhatsApp sharing يعمل
- [ ] Local storage يحفظ البيانات
- [ ] لا توجد مسافات فارغة أو أخطاء إملائية

### 6. استخدام GitHub Issues

#### للإبلاغ عن خطأ:
```markdown
## الوصف
وصف واضح للمشكلة

## خطوات إعادة الإنتاج
1. افتح التطبيق
2. أرفع صورة
3. لاحظ الخطأ

## السلوك المتوقع
ماذا كان يجب أن يحدث

## السلوك الفعلي
ماذا حدث بالفعل

## معلومات النظام
- المتصفح: Chrome 120
- النظام: Windows 11
- الإصدار: v1.0.0
```

#### لطلب ميزة جديدة:
```markdown
## الوصف
وصف الميزة المطلوبة

## الفائدة
ما الفائدة من هذه الميزة

## الحل المقترح
كيف يمكن تطبيقها

## بدائل
حلول بديلة
```

## 📚 موارد مفيدة

- [Git Guide](https://git-scm.com/doc)
- [JavaScript ES6+](https://es6-features.org/)
- [CSS Tricks](https://css-tricks.com/)
- [Google Gemini API](https://ai.google.dev/)

## 🎯 الأولويات

### High Priority
- ✅ تحسينات الأمان
- ✅ إصلاح الأخطاء
- ✅ تحسين الأداء

### Medium Priority
- 🔄 ميزات جديدة
- 🔄 تحسينات الواجهة

### Low Priority
- 📝 توثيق
- 💅 تنسيقات بصرية

## 💬 قنوات التواصل

- **GitHub Issues**: للنقاش الرسمي
- **Discussions**: للأسئلة العامة
- **Pull Requests**: للمراجعة

## ✅ قائمة التحقق قبل الـ PR

```markdown
- [ ] اختبرت الكود محلياً
- [ ] لا توجد أخطاء في console
- [ ] اتبعت معايير الكود
- [ ] أضفت تعليقات حيث لزم الأمر
- [ ] حدثت documentation إن لزم
- [ ] لا توجد Merge conflicts
- [ ] الرسالة واضحة ومفيدة
```

## 🎉 نهايةً

شكراً لمساهمتك! 🚀

كل إضافة تساعد على جعل المشروع أفضل.

للأسئلة، فتح issue أو تواصل معنا!

---

**ترحيب بالمساهمين الجدد** 👋