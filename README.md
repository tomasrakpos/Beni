# بنی — وب‌سایت استودیو دیجیتال

**نسخه آنلاین:** [beni-studio-ten.vercel.app](https://beni-studio-ten.vercel.app)

یک وب‌سایت فارسی و راست‌چین برای استودیو دیجیتال «بنی»؛ ساخته‌شده با React، TypeScript و Vite. طراحی واکنش‌گرا است و فرم شروع پروژه با Supabase و سیاست‌های امن Row Level Security کار می‌کند.

## امکانات

- طراحی کاملاً فارسی و RTL با فونت متغیر وزیرمتن (به‌صورت self-hosted)
- صفحه اصلی، نمونه‌کارهای مفهومی، خدمات، مسیر همکاری، معرفی استودیو و سؤالات پرتکرار
- فرم اعتبارسنجی‌شده شروع پروژه با پیام موفقیت و خطا
- ذخیره درخواست‌ها در Supabase بدون دسترسی عمومی به خواندن پیام‌ها
- منوی موبایل، انیمیشن‌های ظریف و پشتیبانی از `prefers-reduced-motion`
- متادیتای SEO، favicon اختصاصی و تنظیمات امنیتی و کش Vercel

## اجرای محلی

```bash
npm install
cp .env.example .env.local
npm run dev
```

مقادیر عمومی پروژه Supabase را در `.env.local` قرار دهید:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
```

> فقط از **Publishable key** استفاده کنید. کلیدهای `service_role` یا `secret` هرگز نباید در کد فرانت‌اند یا مخزن قرار بگیرند.

## پایگاه داده

Migration جدول درخواست‌ها در مسیر زیر قرار دارد:

```text
supabase/migrations/20261201120000_create_beni_project_inquiries.sql
```

جدول `beni_project_inquiries` دارای RLS است. نقش‌های `anon` و `authenticated` فقط مجاز به `INSERT` در ستون‌های فرم هستند و هیچ سیاست `SELECT`، `UPDATE` یا `DELETE` عمومی وجود ندارد.

## بررسی کیفیت

```bash
npm run build
npm test
```

## انتشار روی Vercel

پروژه برای Vite و خروجی `dist` تنظیم شده است. پس از اتصال مخزن GitHub به Vercel، دو متغیر محیطی بالا را برای محیطهای Production و Preview اضافه کنید. تنظیمات Build و هدرهای امنیتی در `vercel.json` قرار دارند.

## محتوای نمونه

برندها و نمونه‌کارهای «نوا»، «هفت» و «پِی» پروژه‌های مفهومی برای نمایش سبک طراحی هستند و به مشتریان واقعی اشاره ندارند.
