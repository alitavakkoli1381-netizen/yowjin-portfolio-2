# 🎨 پروژه پورتفولیو Glowlytics - نسخه جدید

## ✨ تغییرات اعمال شده

### 🎯 طراحی کاملاً جدید
این پروژه با الهام از دیزاین Glowlytics به طور کامل بازسازی شده است:

- ✅ **بک‌گراند تیره Navy Blue** با افکت ستاره‌های متحرک
- ✅ **Glassmorphism Cards** - کارت‌های شیشه‌ای شفاف با blur effect
- ✅ **انیمیشن‌های Float** - المان‌های شناور و متحرک
- ✅ **تایپوگرافی Bold** - فونت‌های بزرگ و پررنگ
- ✅ **Gradient Text** - متن‌های با گرادیانت رنگی
- ✅ **دکمه‌های Rounded** - دکمه‌های گرد با border
- ✅ **پالت رنگی آبی-بنفش** - رنگ‌های مدرن و حرفه‌ای

---

## 🚀 نصب و اجرا

### پیش‌نیازها
- Node.js نسخه 16 یا بالاتر
- npm یا yarn

### مراحل نصب

1. **نصب پکیج‌ها:**
\`\`\`bash
npm install
# یا
yarn install
\`\`\`

2. **اجرای پروژه در حالت Development:**
\`\`\`bash
npm run dev
# یا
yarn dev
\`\`\`

3. **مشاهده پروژه:**
پروژه روی آدرس زیر اجرا می‌شود:
\`\`\`
http://localhost:3000
\`\`\`

4. **Build برای Production:**
\`\`\`bash
npm run build
npm start
# یا
yarn build
yarn start
\`\`\`

---

## 📁 ساختار فایل‌ها

\`\`\`
src/
├── app/
│   ├── globals.css          # استایل‌های سراسری + Glassmorphism
│   ├── layout.tsx           # Layout اصلی
│   └── page.tsx             # صفحه اصلی
├── components/
│   ├── Navbar.tsx           # نوار ناوبری شیشه‌ای
│   ├── Hero.tsx             # بخش Hero با کارت‌های شناور
│   ├── About.tsx            # درباره ما با آمار
│   ├── Services.tsx         # خدمات با کارت‌های گلس
│   ├── Portfolio.tsx        # نمونه کارها با اسلایدر
│   ├── Contact.tsx          # فرم تماس
│   └── Footer.tsx           # فوتر
├── context/
│   └── AppContext.tsx       # مدیریت Theme و Language
└── lib/
    └── translations.ts      # ترجمه‌های فارسی/انگلیسی
\`\`\`

---

## 🎨 ویژگی‌های طراحی

### رنگ‌ها
- **Background**: #0a0e27 (Navy Blue تیره)
- **Primary**: #5b7fff (آبی روشن)
- **Secondary**: #7c8aff (بنفش روشن)
- **Text**: سفید با opacity متغیر

### افکت‌ها
1. **Glassmorphism**:
   - Background: rgba(30, 41, 82, 0.4)
   - Backdrop-filter: blur(20px)
   - Border: rgba(91, 127, 255, 0.2)

2. **Animations**:
   - Float: حرکت بالا و پایین
   - Stars: حرکت ستاره‌های پس‌زمینه
   - Hover: Scale و Shadow

---

## 🌐 قابلیت‌ها

- ✅ **Responsive Design** - نمایش عالی در تمام سایزها
- ✅ **Dark Mode** - طراحی تیره حرفه‌ای
- ✅ **RTL/LTR Support** - پشتیبانی کامل از فارسی و انگلیسی
- ✅ **Smooth Animations** - انیمیشن‌های نرم با Framer Motion
- ✅ **Performance** - بهینه‌سازی شده برای سرعت بالا

---

## 🛠️ تکنولوژی‌ها

- **Next.js 14** - React Framework
- **TypeScript** - Type Safety
- **Tailwind CSS** - Utility-First CSS
- **Framer Motion** - Animation Library
- **React Icons** - Icon Library

---

## 📝 یادداشت‌های مهم

### تغییرات کلیدی نسبت به نسخه قبل:

1. **حذف Dark/Light Mode Toggle** - فقط Dark Mode
2. **تغییر کامل رنگ‌ها** - از Purple-Pink به Blue-Purple
3. **افزودن Starry Background** - پس‌زمینه ستاره‌دار
4. **کارت‌های Glassmorphism** - به جای کارت‌های ساده
5. **تایپوگرافی جدید** - فونت‌های بزرگ‌تر و bold
6. **Layout جدید** - شبیه به Glowlytics design

---

## 🎯 سفارشی‌سازی

### تغییر رنگ‌ها:
فایل \`globals.css\` را ویرایش کنید:
\`\`\`css
.glass-card {
  background: rgba(30, 41, 82, 0.4); /* تغییر این رنگ */
  border: 1px solid rgba(91, 127, 255, 0.2); /* تغییر این رنگ */
}
\`\`\`

### تغییر محتوا:
فایل \`translations.ts\` را ویرایش کنید برای تغییر متن‌های فارسی و انگلیسی.

---

## 📞 پشتیبانی

برای هرگونه سوال یا مشکل، لطفاً با ما تماس بگیرید.

---

**ساخته شده با ❤️ برای شما**
