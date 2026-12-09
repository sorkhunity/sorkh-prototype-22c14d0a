export const BRAND_TOKENS = {
  dominant: "#4F46E5",
  secondary: "#F97316",
  neutral: "#F8FAFC",
};

export const INITIAL_XP = 450;

export interface WorkflowTemplate {
  id: string;
  title: string;
  category: string;
  timeSaved: string;
  description: string;
  icon: string;
}

export const SAMPLE_WORKFLOWS: WorkflowTemplate[] = [
  {
    id: "wf-1",
    title: "تقویم محتوایی اینستاگرام و لینکدین",
    category: "مارکتینگ",
    timeSaved: "۵ ساعت در هفته",
    description: "تولید خودکار سرتیتر، کپشن و هشتگ‌های تخصصی بر اساس موضوع هفتگی.",
    icon: "Calendar"
  },
  {
    id: "wf-2",
    title: "کمپین ایمیل مارکتینگ خوش‌آمدگویی",
    category: "ایمیل",
    timeSaved: "۳ ساعت در هفته",
    description: "طراحی زنجیره ایمیل‌های خودکار برای لیدهای جدید با هوش مصنوعی.",
    icon: "Mail"
  },
  {
    id: "wf-3",
    title: "تحلیل بازخورد مشتریان و نظرسنجی",
    category: "تحلیل داده",
    timeSaved: "۴ ساعت در هفته",
    description: "دسته‌بندی خودکار نظرات و استخراج نکات کلیدی رضایت مشتری.",
    icon: "BarChart3"
  }
];

export const INITIAL_TEMPLATES = SAMPLE_WORKFLOWS;

export const INITIAL_TASKS = [
  {
    id: "task-1",
    title: "تقویم محتوایی بهار ۱۴۰۴",
    type: "تقویم محتوایی",
    status: "تکمیل‌شده",
    timeSaved: "۵ ساعت",
    created_at: new Date().toISOString()
  },
  {
    id: "task-2",
    title: "ایمیل خوش‌آمدگویی مشتریان جدید",
    type: "ایمیل مارکتینگ",
    status: "فعال",
    timeSaved: "۳ ساعت",
    created_at: new Date().toISOString()
  }
];

export const PRICING_PLANS = [
  {
    id: "basic",
    name: "پایه (شروع سریع)",
    price: "۱۹۹,۰۰۰",
    period: "ماهانه",
    desc: "مناسب برای متخصصان فردی که می‌خواهند کارهای تکراری روزمره را خودکار کنند.",
    features: [
      "دسترسی به استودیو ساخت هوش مصنوعی",
      "تا ۱۰۰ اجرای اتوماسیون در ماه",
      "قالب‌های آماده بازاریابی",
      "پشتیبانی ایمیلی"
    ],
    badge: "",
    cta: "انتخاب پلن پایه"
  },
  {
    id: "pro",
    name: "حرفه‌ای (پیشنهادی سارا)",
    price: "۴۹۹,۰۰۰",
    period: "ماهانه",
    desc: "مناسب مدیران مارکتینگ و افراد حرفه‌ای که به اتوماسیون پیشرفته تقویم نیاز دارند.",
    features: [
      "اجرای نامحدود اتوماسیون‌ها",
      "دسترسی کامل به نقشه‌های راه شغلی",
      "ذخیره‌سازی الگوهای سفارشی سارا",
      "پشتیبانی آنلاین و اختصاصی",
      "امتیاز ویژه XP و پاداش‌های پیشرفت"
    ],
    badge: "پیشنهاد ویژه سارا",
    cta: "انتخاب پلن حرفه‌ای"
  },
  {
    id: "team",
    name: "تیمی و سازمانی",
    price: "۱,۲۰۰,۰۰۰",
    period: "ماهانه",
    desc: "برای تیم‌های مارکتینگ و آژانس‌های تبلیغاتی با نیاز به کار تیمی روی اتوماسیون.",
    features: [
      "تا ۵ کاربر همکار در پنل",
      "اتوماسیون‌های اشتراکی تیمی",
      "مدیریت متمرکز تقویم محتوایی",
      "آموزش اختصاصی و مشاوره هوش مصنوعی",
      "گزارش‌گیری پیشرفته پیشرفت"
    ],
    badge: "",
    cta: "تماس برای خرید تیمی"
  }
];
