# Support Center | مرکز پشتیبانی

این پروژه یک داشبورد مدیریت درخواست‌های پشتیبانی است که با توجه به طرح ارائه‌شده برای نسخه دسکتاپ و موبایل پیاده‌سازی شده است. کاربر می‌تواند درخواست‌ها را بر اساس دسته‌بندی، وضعیت و فیلترهای مختلف مشاهده کند و جزئیات هر درخواست را ببیند. اطلاعات از Mock API ابابیل دریافت می‌شود و برای نمایش لیست از داده‌های ثابت استفاده نشده است.

## تکنولوژی‌های استفاده‌شده

- **Next.js (App Router):** ساختار اصلی پروژه و مدیریت صفحات
- **TypeScript:** تعریف نوع داده‌های API، پارامترها و props کامپوننت‌ها
- **Tailwind CSS:** طراحی رابط کاربری و پیاده‌سازی حالت واکنش‌گرا
- **TanStack Query:** دریافت اطلاعات، کش کردن داده‌ها و مدیریت وضعیت درخواست‌ها
- **Axios:** ارسال درخواست‌های HTTP به API
- **Lucide React:** آیکون‌های رابط کاربری

## راه‌اندازی پروژه

پس از دریافت پروژه، دستورات زیر را در پوشه اصلی اجرا کنید:

```bash
npm install
npm run dev
```

سپس آدرس [http://localhost:3000](http://localhost:3000) را در مرورگر باز کنید.

آدرس پیش‌فرض API برابر با `https://ababilb2b.ir` است. در صورت نیاز می‌توان آن را در فایل `.env.local` تغییر داد:

```env
NEXT_PUBLIC_API_URL=https://ababilb2b.ir
```

مستندات API: [Swagger](https://ababilb2b.ir/swagger/index.html)

## ساختار پروژه

```text
app/
├── components/       # کامپوننت‌های رابط کاربری
├── hooks/            # مدیریت دریافت داده‌ها و پارامترهای URL
├── lib/              # تنظیمات Axios، توابع API و توابع کمکی
├── types/            # تایپ‌های TypeScript
├── globals.css       # استایل‌های عمومی و رنگ‌های پروژه
├── layout.tsx        # ساختار کلی برنامه
├── page.tsx          # صفحه اصلی داشبورد
└── providers.tsx     # تنظیمات TanStack Query
```

## نحوه پیاده‌سازی

### ۱. ارتباط با API

ابتدا یک instance از Axios در فایل `axios.ts` ایجاد شده تا آدرس اصلی API و تنظیمات مشترک در یک محل قرار بگیرند. سپس در `api.ts` سه تابع برای دریافت اطلاعات تعریف شده‌اند:

| تابع | مسیر API | کاربرد |
| --- | --- | --- |
| `getMetadata` | `/api/mock/support/metadata` | دریافت دسته‌بندی‌ها، وضعیت‌ها، اولویت‌ها و انواع درخواست |
| `getRequests` | `/api/mock/support/requests` | دریافت لیست درخواست‌ها با فیلتر، مرتب‌سازی و صفحه‌بندی |
| `getRequestById` | `/api/mock/support/requests/{id}` | دریافت جزئیات یک درخواست |

نوع داده‌های دریافتی و پارامترهای ارسالی در فایل `types/support.ts` تعریف شده‌اند. API عمومی است و نیازی به احراز هویت ندارد.

### ۲. مدیریت داده‌ها

برای هر بخش از API یک hook در فایل `useSupport.ts` تعریف شده است. با استفاده از TanStack Query، نیازی به مدیریت دستی وضعیت loading، error و cache برای هر درخواست نیست.

پارامترهای فیلتر و صفحه‌بندی در `queryKey` قرار گرفته‌اند تا با تغییر آن‌ها اطلاعات متناسب از API دریافت شود. داده‌های قبلی هنگام دریافت صفحه جدید به کمک `keepPreviousData` حفظ می‌شوند. همچنین `AbortSignal` برای لغو درخواست‌هایی که دیگر مورد نیاز نیستند استفاده شده است.

### ۳. فیلترها و جستجو

چهار دسته Flight، Hotel، Rail و Other در داشبورد وجود دارند. گزینه‌های Type بر اساس دسته‌بندی انتخاب‌شده از Metadata دریافت می‌شوند. کاربر می‌تواند بر اساس بازه تاریخ، شماره SR یا PO، اولویت و نوع درخواست جستجو کند.

جستجوی شماره مرجع در Header و بخش Filters از یک state مشترک استفاده می‌کند. برای جلوگیری از ارسال درخواست به ازای هر حرف، جستجو با تأخیر ۴۰۰ میلی‌ثانیه (Debounce) انجام می‌شود. سایر فیلترها با دکمه Search اعمال می‌شوند و دکمه Reset فیلترهای فرم را پاک می‌کند.

تب‌های وضعیت به‌صورت تک‌انتخابی طراحی شده‌اند. گزینه Unread یک وضعیت مستقل نیست و با پارامتر `unread=true` به API ارسال می‌شود. شمارنده‌های تب‌ها نیز مستقیماً از `statusCounts` در پاسخ API دریافت می‌شوند.

### ۴. مدیریت URL، مرتب‌سازی و صفحه‌بندی

فیلترهای اعمال‌شده، وضعیت انتخابی، شماره صفحه و تنظیمات مرتب‌سازی در Query Parameters آدرس صفحه نگهداری می‌شوند. این کار در hook مربوط به `useRequestParams.ts` انجام می‌شود و باعث می‌شود تنظیمات پس از Refresh صفحه باقی بمانند.

مرتب‌سازی بر اساس تاریخ ایجاد، آخرین تغییر، اولویت یا شماره مرجع و در دو جهت صعودی و نزولی انجام می‌شود. اندازه صفحه نیز قابل تغییر است. تمام این عملیات در سمت API انجام می‌شوند و نیازی به دریافت تمام ۱۰ هزار رکورد یا فیلتر کردن آن‌ها در مرورگر نیست. با تغییر فیلترها، شماره صفحه به صفحه اول بازمی‌گردد.

### ۵. طراحی رابط کاربری

صفحه اصلی به کامپوننت‌های کوچک‌تر مانند `Header`، `CategoryTabs`، `Filters`، `StatusTabs`، `RequestList`، `RequestCard` و `Pagination` تقسیم شده است تا کد خواناتر باشد.

طراحی با Tailwind CSS انجام شده و با توجه به اندازه صفحه تغییر می‌کند. در دسکتاپ اطلاعات درخواست‌ها به شکل ردیفی و در موبایل به شکل کارت نمایش داده می‌شوند. تب‌های وضعیت در صفحه‌های کوچک قابلیت اسکرول افقی دارند. رنگ‌ها، گرادیان دکمه‌های آبی و استایل‌های عمومی در `globals.css` قرار گرفته‌اند.

### ۶. وضعیت‌های مختلف دریافت اطلاعات

- هنگام بارگذاری اولیه، Skeleton نمایش داده می‌شود.
- در صورت خالی بودن لیست، پیام No requests found نمایش داده می‌شود.
- در صورت خطای API، پیام مناسب نمایش داده می‌شود و برای خطاهای معمول امکان تلاش مجدد وجود دارد.
- هنگام دریافت اطلاعات جدید، وضعیت به‌روزرسانی لیست نمایش داده می‌شود.
- با کلیک روی آیکون مشاهده، جزئیات درخواست از API دریافت و در Modal نمایش داده می‌شود.

## تست سناریوهای API

برای بررسی رفتار رابط کاربری در شرایط مختلف، می‌توان پارامتر `scenario` را به آدرس صفحه اضافه کرد:

| آدرس نمونه | کاربرد |
| --- | --- |
| `/?scenario=slow` | پاسخ با تأخیر و بررسی Loading |
| `/?scenario=empty` | بررسی لیست خالی |
| `/?scenario=error` | بررسی خطای 503 |
| `/?scenario=rate_limit` | بررسی محدودیت درخواست و خطای 429 |

با حذف این پارامتر، برنامه به حالت عادی بازمی‌گردد.

برای بررسی کد و ساخت نسخه نهایی نیز می‌توان دستورات زیر را اجرا کرد:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## محدوده پروژه

تمرکز این پروژه بر نمایش و مدیریت لیست درخواست‌ها و رعایت طرح ارائه‌شده بوده است. دکمه New Request برای حفظ ظاهر طرح در صفحه وجود دارد اما فرم ایجاد درخواست در نسخه فعلی پیاده‌سازی نشده است. بخش اعلان‌ها و پروفایل نیز صرفاً نمایشی هستند. جزئیات درخواست بر اساس اطلاعات دریافتی از API نمایش داده می‌شود و برای ساختار داخلی آن هنوز تایپ اختصاصی کامل تعریف نشده است.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
