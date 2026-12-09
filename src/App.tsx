import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { BRAND_TOKENS, INITIAL_TEMPLATES, INITIAL_TASKS, INITIAL_XP } from "./lib/theme";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [xp, setXp] = useState<number>(INITIAL_XP);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#/", "") || "home";
      setCurrentTab(hash);
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (tab: string) => {
    window.location.hash = `#/${tab}`;
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F8FAFC] text-slate-900 font-sans antialiased selection:bg-[#F97316] selection:text-white" dir="rtl">
      <Navbar currentTab={currentTab} setCurrentTab={navigateTo} xp={xp} />

      <main className="flex-1">
        {currentTab === "home" && (
          <div className="space-y-16 pb-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#4F46E5] text-white py-20 px-4 sm:px-8 lg:px-16">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F97316_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F97316]/20 border border-[#F97316]/30 text-[#F8FAFC] text-xs font-medium">
                    <span>✨ دستیار هوش مصنوعی بدون کدنویسی</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-pulse" />
                  </div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                    نسلی نو؛ اتوماسیون کارهای روزمره برای متخصصان غیرفنی
                  </h1>
                  <p className="text-lg text-[#F8FAFC] max-w-2xl leading-relaxed">
                    مانند سارا (مدیر مارکتینگ ۳۲ ساله)، ساعت‌ها وقت خود را روی تقویم محتوایی و ایمیل‌های تکراری هدر ندهید. با یادگیری در حین عمل، کارهای خسته‌کننده را به هوش مصنوعی بسپارید.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <button
                      onClick={() => navigateTo("assessment")}
                      className="px-8 py-4 rounded-xl bg-[#F97316] hover:bg-[#4F46E5] text-[#F8FAFC] font-bold shadow-lg shadow-[#F97316]/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-3 text-lg"
                    >
                      <span>شروع آزمون شغلی سارا</span>
                      <span className="text-xl">←</span>
                    </button>
                    <button
                      onClick={() => navigateTo("studio")}
                      className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 backdrop-blur-sm transition-all"
                    >
                      ورودی به استودیو ساخت ⚡
                    </button>
                  </div>
                  <div className="pt-6 flex items-center gap-6 text-xs text-[#F8FAFC]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#4F46E5]" />
                      <span>بدون نیاز به دانش برنامه‌نویسی</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#4F46E5]" />
                      <span>صرفه‌جویی ۱۵ ساعت در هفته</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 relative">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#4F46E5]/40 backdrop-blur group">
                    <img
                      src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg"
                      alt="متخصص مارکتینگ در حال کار با نسلی نو"
                      className="w-full h-[400px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4F46E5] via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-6 right-6 left-6 p-4 rounded-xl bg-slate-900/80 backdrop-blur border border-white/10 text-white space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-[#F97316]">پرونده پرسونای نمونه</span>
                        <span className="text-xs bg-[#F97316]/30 text-[#F8FAFC] px-2 py-0.5 rounded">۴۵۰ امتیاز XP</span>
                      </div>
                      <p className="text-sm font-bold">سارا — مدیر مارکتینگ (اتوماسیون تقویم محتوا)</p>
                      <p className="text-xs text-slate-300">"دیگر ساعت ۳ نصف شب ایمیل‌ها را دستی نمی‌فرستم!"</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Diagnostic Gallery Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 space-y-12">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">گالری عارضه‌یابی و اتوماسیون روزمره</h2>
                <p className="text-slate-600">ببینید نسلی نو چطور کارهای طاقت‌فرسای مارکتینگ و فروش را در کسری از ثانیه خودکار می‌کند.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] text-[#4F46E5] flex items-center justify-center font-bold text-xl">📅</div>
                  <h3 className="text-xl font-bold text-slate-900">تقویم محتوایی خودکار</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">تولید تقویم ماهانه اینستاگرام و وبلاگ بر اساس محصول و مخاطب هدف شما در کمتر از ۲ دقیقه.</p>
                  <button onClick={() => navigateTo("studio")} className="text-sm font-semibold text-[#F97316] hover:text-[#4F46E5] inline-flex items-center gap-1">
                    <span>تست تقویم محتوا</span> <span>←</span>
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] text-[#F97316] flex items-center justify-center font-bold text-xl">✉️</div>
                  <h3 className="text-xl font-bold text-slate-900">کمپین ایمیل مارکتینگ</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">طراحی سری ایمیل‌های خوش‌آمدگویی و پیگیری فروش با لحن برند شما و نرخ تبدیل بالا.</p>
                  <button onClick={() => navigateTo("studio")} className="text-sm font-semibold text-[#F97316] hover:text-[#4F46E5] inline-flex items-center gap-1">
                    <span>ساخت ایمیل فروش</span> <span>←</span>
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] text-[#4F46E5] flex items-center justify-center font-bold text-xl">🎯</div>
                  <h3 className="text-xl font-bold text-slate-900">مسیر یادگیری در حین عمل</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">ویدیوهای کوتاه ۲ دقیقه‌ای و قالب‌های آماده که دقیقاً روی چالش‌های شغلی شما متمرکز هستند.</p>
                  <button onClick={() => navigateTo("learning")} className="text-sm font-semibold text-[#F97316] hover:text-[#4F46E5] inline-flex items-center gap-1">
                    <span>مشاهده مسیرها</span> <span>←</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentTab === "assessment" && (
          <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200 space-y-8">
              <div className="space-y-3 text-center max-w-2xl mx-auto">
                <span className="px-3 py-1 rounded-full bg-[#F8FAFC] text-[#F97316] text-xs font-semibold">آزمون هوشمند عارضه‌یابی</span>
                <h1 className="text-3xl font-extrabold text-slate-900">نقشه راه اتوماسیون شغلی شما</h1>
                <p className="text-slate-600">شغل خود را وارد کنید تا نسلی نو چالش‌های اتلاف وقت شما را تحلیل کرده و نقشه راه اختصاصی صادر کند.</p>
              </div>

              <div className="space-y-6 max-w-xl mx-auto bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-900">شغل یا حوزه تخصصی شما چیست؟</label>
                  <input
                    type="text"
                    defaultValue="مدیر مارکتینگ (مثال سارا)"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-900">بزرگترین اتلاف وقت روزانه شما؟</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] bg-white">
                    <option>تقویم محتوایی و نوشتن کپشن اینستاگرام</option>
                    <option>پاسخ به ایمیل‌های انبوه و پیگیری مشتریان</option>
                    <option>گزارش‌دهی و تحلیل داده‌های هفتگی</option>
                  </select>
                </div>
                <button
                  onClick={() => {
                    alert("نقشه راه اتوماسیون تقویم محتوایی برای شما ایجاد شد! ۴۵۰ امتیاز XP به حساب شما واریز گردید.");
                    navigateTo("studio");
                  }}
                  className="w-full py-4 rounded-xl bg-[#F97316] hover:bg-[#4F46E5] text-[#F8FAFC] font-bold shadow-lg shadow-[#F97316]/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>تولید نقشه راه اختصاصی</span>
                  <span>✨</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {currentTab === "studio" && (
          <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-[#F97316] uppercase tracking-wider">استودیو ساخت هوش مصنوعی</span>
                <h1 className="text-3xl font-extrabold text-slate-900">دستیار اتوماسیون سارا</h1>
              </div>
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200">
                <span className="w-3 h-3 rounded-full bg-[#F97316] animate-pulse" />
                <span className="text-sm font-bold text-slate-700">امتیاز XP فعال: ۴۵۰</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
                <h2 className="text-lg font-bold text-slate-900">قالب‌های آماده ایمیل و تقویم</h2>
                <div className="space-y-3">
                  {INITIAL_TEMPLATES.map((tpl) => (
                    <div key={tpl.id} className="p-4 rounded-xl border border-slate-200 hover:border-[#4F46E5] transition-all cursor-pointer bg-slate-50/50">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#F8FAFC] text-[#4F46E5]">{tpl.category}</span>
                        <span className="text-xs text-slate-500">{tpl.savedCount} ذخیره</span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm">{tpl.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{tpl.preview}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <span className="font-bold text-slate-900">چت با دستیار هوشمند نسلی نو</span>
                    <span className="text-xs text-slate-500">مدل اختصاصی مارکتینگ سارا</span>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl space-y-3 border border-slate-200 text-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#4F46E5] text-white flex items-center justify-center font-bold text-xs shrink-0">AI</div>
                      <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 text-slate-800 space-y-2 flex-1">
                        <p>سلام سارا! من آماده‌ام تا ایمیل مارکتینگ این هفته یا تقویم کمپین پاییزه را برایت بنویسم. چه موضوعی مد نظرت است؟</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <input
                    type="text"
                    placeholder="مثلا: بنویس ایمیل پیگیری برای مشتریان مردد..."
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] text-sm"
                  />
                  <button
                    onClick={() => alert("محتوا با موفقیت تولید و در سوابق ذخیره شد! +۵۰ امتیاز XP")}
                    className="px-6 py-3 rounded-xl bg-[#F97316] hover:bg-[#4F46E5] text-[#F8FAFC] font-bold text-sm shadow transition-all"
                  >
                    تولید کن ⚡
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentTab === "learning" && (
          <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#F8FAFC] text-[#4F46E5] text-xs font-semibold">آکادمی نسلی نو</span>
              <h1 className="text-3xl font-extrabold text-slate-900">مسیرهای یادگیری در حین عمل</h1>
              <p className="text-slate-600">مهارت‌های اتوماسیون را بدون کدنویسی و به روش پروژه‌محور بیاموزید.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="aspect-video rounded-xl bg-slate-900 overflow-hidden relative">
                  <img
                    src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg"
                    alt="آموزش اتوماسیون"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#F97316] text-[#F8FAFC] flex items-center justify-center text-xl shadow-lg cursor-pointer hover:scale-110 transition-transform">
                      ▶
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900">استوتوماسیون تقویم محتوایی در ۲۸ دقیقه</h3>
                <p className="text-sm text-slate-600">صفر تا صد خودکارسازی انتشار پست‌ها و مدیریت سوشال مدیا بدون یک خط کد.</p>
                <button
                  onClick={() => navigateTo("studio")}
                  className="w-full py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4F46E5] text-white font-semibold text-sm transition-all"
                >
                  شروع یادگیری عملی
                </button>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="aspect-video rounded-xl bg-slate-900 overflow-hidden relative">
                  <img
                    src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg"
                    alt="آموزش ایمیل مارکتینگ"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#F97316] text-[#F8FAFC] flex items-center justify-center text-xl shadow-lg cursor-pointer hover:scale-110 transition-transform">
                      ▶
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900">قیف فروش خودکار با هوش مصنوعی</h3>
                <p className="text-sm text-slate-600">طراحی ایمیل‌های زنجیره‌ای و پاسخ‌دهی خودکار به مشتریان را قورت دهید.</p>
                <button
                  onClick={() => navigateTo("studio")}
                  className="w-full py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4F46E5] text-white font-semibold text-sm transition-all"
                >
                  شروع یادگیری عملی
                </button>
              </div>
            </div>
          </div>
        )}

        {currentTab === "pricing" && (
          <div className="max-w-6xl mx-auto px-4 py-16 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="px-3 py-1 rounded-full bg-[#F8FAFC] text-[#F97316] text-xs font-semibold">تعرفه‌های شفاف و منصفانه</span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900">پلن مناسب سرعت رشد شما</h1>
              <p className="text-slate-600">انتخاب شده توسط سارا و صدها متخصص مارکتینگ و فروش پیشرو.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">پایه</span>
                  <div className="text-3xl font-black text-slate-900">۱۹۹,۰۰۰ <span className="text-sm font-normal text-slate-500">تومان / ماه</span></div>
                  <p className="text-sm text-slate-600">مناسب متخصصان مستقل و شروع خودکارسازی کارهای فردی.</p>
                  <ul className="space-y-3 text-sm text-slate-700 pt-4 border-t border-slate-100">
                    <li className="flex items-center gap-2">✓ تولید ۵۰ تقویم محتوایی در ماه</li>
                    <li className="flex items-center gap-2">✓ دستیار هوش مصنوعی پایه</li>
                    <li className="flex items-center gap-2">✓ دسترسی به قالب‌های استاندارد</li>
                  </ul>
                </div>
                <button
                  onClick={() => alert("خرید پلن پایه با موفقیت شبیه‌سازی شد! به استودیو هدایت می‌شوید.")}
                  className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all"
                >
                  انتخاب پلن پایه
                </button>
              </div>

              <div className="bg-[#4F46E5] text-white rounded-3xl p-8 shadow-xl relative flex flex-col justify-between space-y-6 transform md:-translate-y-4">
                <div className="absolute -top-3 right-8 bg-[#F97316] text-[#F8FAFC] text-xs font-bold px-4 py-1 rounded-full shadow">
                  پیشنهاد ویژه سارا ⭐
                </div>
                <div className="space-y-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20 text-white">حرفه‌ای</span>
                  <div className="text-3xl font-black text-white">۴۹۹,۰۰۰ <span className="text-sm font-normal text-[#F8FAFC]">تومان / ماه</span></div>
                  <p className="text-sm text-[#F8FAFC]">مخصوص مدیران مارکتینگ و افراد به دنبال صرفه‌جویی جدی در وقت.</p>
                  <ul className="space-y-3 text-sm text-[#F8FAFC] pt-4 border-t border-white/10">
                    <li className="flex items-center gap-2">✓ تقویم محتوایی نامحدود</li>
                    <li className="flex items-center gap-2">✓ دستیار پیشرفته مارکتینگ</li>
                    <li className="flex items-center gap-2">✓ قالب‌های اختصاصی ایمیل فروش</li>
                    <li className="flex items-center gap-2">✓ کسب ۲۰۰ امتیاز XP پاداش</li>
                  </ul>
                </div>
                <button
                  onClick={() => alert("تبریک! خرید پلن حرفه‌ای پیشنهادی سارا با موفقیت شبیه‌سازی شد.")}
                  className="w-full py-4 rounded-xl bg-[#F97316] hover:bg-[#4F46E5] text-[#F8FAFC] font-extrabold text-base shadow-lg shadow-[#F97316]/40 transition-all"
                >
                  خرید پلن حرفه‌ای ⚡
                </button>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">تیمی</span>
                  <div className="text-3xl font-black text-slate-900">۱,۲۰۰,۰۰۰ <span className="text-sm font-normal text-slate-500">تومان / ماه</span></div>
                  <p className="text-sm text-slate-600">مخصوص آژانس‌ها و تیم‌های مارکتینگ با دسترسی همگانی.</p>
                  <ul className="space-y-3 text-sm text-slate-700 pt-4 border-t border-slate-100">
                    <li className="flex items-center gap-2">✓ تا ۵ کاربر همزمان</li>
                    <li className="flex items-center gap-2">✓ فضای اشتراک‌گذاری قالب‌ها</li>
                    <li className="flex items-center gap-2">✓ پشتیبانی اختصاصی ۲۴ ساعته</li>
                  </ul>
                </div>
                <button
                  onClick={() => alert("خرید پلن تیمی با موفقیت شبیه‌سازی شد!")}
                  className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all"
                >
                  انتخاب پلن تیمی
                </button>
              </div>
            </div>
          </div>
        )}

        {currentTab === "dashboard" && (
          <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-[#F97316]">داشبورد اختصاصی پرسونای سارا</span>
                <h1 className="text-3xl font-extrabold text-slate-900">سلام سارا، خوش آمدی!</h1>
              </div>
              <div className="flex items-center gap-3 bg-[#F8FAFC] border border-[#F8FAFC] px-5 py-3 rounded-2xl">
                <div className="text-2xl">🏆</div>
                <div>
                  <div className="text-xs text-[#F97316] font-medium">مجموع امتیاز XP شما</div>
                  <div className="text-xl font-black text-[#4F46E5]">۴۵۰ امتیاز</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">تسک‌های خودکارشده این هفته</span>
                <div className="text-3xl font-black text-slate-900">۱۴ تسک</div>
                <p className="text-xs text-[#F97316] font-medium">↑ ۱۸٪ بیشتر از هفته گذشته</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">زمان صرفه‌جویی شده</span>
                <div className="text-3xl font-black text-slate-900">۱۲.۵ ساعت</div>
                <p className="text-xs text-[#F97316] font-medium">معادل ۲ روز کاری آزاد</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">قالب‌های ذخیره‌شده فعال</span>
                <div className="text-3xl font-black text-slate-900">۸ قالب</div>
                <p className="text-xs text-[#4F46E5] font-medium">آخرین ویرایش: امروز</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900">آخرین تسک‌ها و وضعیت اتوماسیون</h2>
              <div className="divide-y divide-slate-100">
                {INITIAL_TASKS.map((task) => (
                  <div key={task.id} className="py-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{task.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{task.category} — {task.savedAt}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F8FAFC] text-[#F97316]">
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
