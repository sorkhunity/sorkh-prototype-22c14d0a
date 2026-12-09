import React from "react";
import { Sparkles, ShieldCheck, Heart, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#4F46E5] text-white pt-12 pb-8 mt-16 border-t border-white/10" dir="rtl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F97316] text-white shadow">
                <Sparkles className="h-6 w-6" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">نسلی نو</span>
            </div>
            <p className="text-sm text-[#F8FAFC]/80 leading-relaxed max-w-md">
              پلتفرم نسل نو، دستیار هوش مصنوعی برای اتوماسیون کارهای روزمره متخصصان غیرفنی از طریق یادگیری در حین عمل. طراحی شده برای سارا و هزاران مدیر مارکتینگ که زمان خود را به خلق ارزش اختصاص می‌دهند نه کارهای تکراری.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#F8FAFC]/70">
              <ShieldCheck className="h-4 w-4 text-[#F97316]" />
              <span>امنیت داده‌ها و اتوماسیون بدون نیاز به کدنویسی</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">بخش‌های کلیدی</h3>
            <ul className="space-y-2.5 text-sm text-[#F8FAFC]/80">
              <li>
                <a href="#assessment" className="hover:text-[#F97316] transition-colors flex items-center gap-1">
                  آزمون شغلی و نقشه راه
                </a>
              </li>
              <li>
                <a href="#studio" className="hover:text-[#F97316] transition-colors flex items-center gap-1">
                  استودیو ساخت هوش مصنوعی
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#F97316] transition-colors flex items-center gap-1">
                  تعرفه پلن‌ها و اشتراک
                </a>
              </li>
              <li>
                <a href="#dashboard" className="hover:text-[#F97316] transition-colors flex items-center gap-1">
                  داشبورد سارا و امتیاز XP
                </a>
              </li>
            </ul>
          </div>

          {/* Persona highlight */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">پرسونای مرجع</h3>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10 space-y-2">
              <p className="text-xs font-bold text-[#F97316]">سارا - مدیر مارکتینگ (۳۲ ساله)</p>
              <p className="text-xs text-[#F8FAFC]/90 leading-relaxed">
                درد: اتلاف وقت روی تقویم محتوایی و ایمیل<br />
                نیاز: اتوماسیون بدون کدنویسی و خروجیی‌های فوری.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F8FAFC]/70">
          <p>© تمامی حقوق برای پلتفرم «نسلی نو» محفوظ است.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            ساخته شده با <Heart className="h-3.5 w-3.5 text-[#F97316] fill-current" /> برای مدیران مارکتینگ ایران
          </p>
        </div>
      </div>
    </footer>
  );
};
