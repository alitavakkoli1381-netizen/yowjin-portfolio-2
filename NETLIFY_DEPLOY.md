# 🚀 راهنمای دیپلوی در Netlify

## مشکل قبلی و راه‌حل

مشکلی که در بیلد Netlify داشتید به خاطر استفاده از `@apply` در فایل `globals.css` بود که با Tailwind CSS در محیط production مشکل داشت. این مشکل حل شده است.

## تغییرات انجام شده

✅ فایل `src/app/globals.css` بازنویسی شد  
✅ از `@apply` استفاده نشد  
✅ CSS خالص و سازگار با Netlify استفاده شد

## مراحل دیپلوی در Netlify

### روش ۱: اتصال به GitHub (پیشنهادی)

1. **آپلود کد به GitHub**
   - اگر گیت‌هاب ندارید، یکی بسازید: https://github.com
   - یک ریپازیتوری جدید بسازید
   - کد پروژه رو آپلود کنید:
   
   ```bash
   cd portfolio-fixed
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **اتصال به Netlify**
   - برو https://netlify.com و لاگین کن
   - کلیک کن روی "Add new site" > "Import an existing project"
   - GitHub رو انتخاب کن
   - ریپازیتوری پروژه رو انتخاب کن

3. **تنظیمات بیلد**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

4. **متغیرهای محیطی (اختیاری)**
   - اگر نیاز داشتید، در بخش "Environment variables" اضافه کنید

5. **Deploy!**
   - روی "Deploy site" کلیک کنید
   - منتظر بمانید تا بیلد تمام شود

### روش ۲: آپلود مستقیم (سریع‌تر)

1. **بیلد لوکال**
   ```bash
   cd portfolio-fixed
   npm install
   npm run build
   ```

2. **دیپلوی با Netlify CLI**
   ```bash
   # نصب Netlify CLI
   npm install -g netlify-cli
   
   # لاگین
   netlify login
   
   # دیپلوی
   netlify deploy --prod
   ```

3. وقتی از شما پرسید:
   - Publish directory: `.next`

## تنظیمات پیشنهادی Netlify

### فایل netlify.toml (اختیاری اما مفید)

این فایل رو در ریشه پروژه بساز:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

## رفع مشکلات احتمالی

### ارور: "Module not found"
```bash
# حذف و نصب مجدد
rm -rf node_modules package-lock.json
npm install
```

### ارور: "Build failed"
- لاگ‌های بیلد رو چک کن
- مطمئن شو که فایل `globals.css` جدید رو استفاده می‌کنی

### سایت سفید است یا استایل ندارد
- توی Netlify برو به: Site settings > Build & deploy > Post processing
- "Asset optimization" رو غیرفعال کن

## بهینه‌سازی برای Production

### 1. اضافه کردن Environment Variables

در Netlify Dashboard:
```
NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app
```

### 2. فعال‌سازی Caching

در `next.config.js`:
```javascript
module.exports = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
    unoptimized: true, // برای Netlify
  },
  output: 'standalone', // کاهش حجم
}
```

### 3. اضافه کردن Analytics

```javascript
// در layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## چک‌لیست قبل از دیپلوی

- [ ] `npm run build` لوکال موفق است
- [ ] تمام تصاویر لود می‌شوند
- [ ] فرم‌ها کار می‌کنند
- [ ] تم تاریک/روشن کار می‌کند
- [ ] تغییر زبان کار می‌کند
- [ ] روی موبایل تست شده

## دامنه سفارشی (اختیاری)

1. در Netlify: Domain settings > Add custom domain
2. دامنه خودت رو اضافه کن
3. DNS رو مطابق دستورات تنظیم کن

## مانیتورینگ

بعد از دیپلوی:
- Analytics رو چک کن
- Performance رو تست کن: https://pagespeed.web.dev/
- Mobile-friendly تست: https://search.google.com/test/mobile-friendly

---

✅ **اکنون پروژه شما آماده دیپلوی در Netlify است!**

اگر مشکلی پیش اومد، لاگ‌های بیلد رو بررسی کن یا اینجا بگو تا کمک کنم.
