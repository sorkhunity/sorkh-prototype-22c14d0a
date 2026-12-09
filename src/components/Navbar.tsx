import OrganizationServices from "./OrganizationServices";
import React from "react";
import { Sparkles, ShoppingBag, User, Menu, X, ArrowLeft, ShieldCheck, Award } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  xp: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, xp }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: "home", label: "معرفی محصول" },
    { id: "assessment", label: "آزمون شغلی و نقشه راه" },
    { id: "studio", label: "استودیو ساخت" },
    { id: "pricing", label: "خرید اشتراک" },
    { id: "dashboard", label: "داشبورد سارا" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#4F46E5] text-white shadow-md" dir="rtl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentTab?.("home")}
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight hover:opacity-95 focus:outline-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F97316] text-white shadow">
              <Sparkles className="h-6 w-6" />
            </div>
            <div className="flex flex-col text-start">
              <span className="text-lg font-black text-white">نسلی نو</span>
              <span className="text-[10px] font-medium text-[#F8FAFC]/80">دستیار هوش مصنوعی مارکتینگ</span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/10 p-1 rounded-full backdrop-blur-sm">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab?.(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-[#F97316] text-white shadow-sm font-bold"
                    : "text-white/90 hover:bg-white/20 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User Persona & XP Badge */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
            <Award className="h-4 w-4 text-[#F97316]" />
            <span className="text-xs font-bold text-white">{xp} XP</span>
          </div>
          <div className="flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full">
            <div className="h-7 w-7 rounded-full bg-[#F97316] flex items-center justify-center text-xs font-bold text-white">
              س
            </div>
            <div className="text-start">
              <p className="text-xs font-bold text-white leading-tight">سارا (۳۲ ساله)</p>
              <p className="text-[10px] text-white/70 leading-tight">مدیر مارکتینگ</p>
            </div>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full">
            <Award className="h-3.5 w-3.5 text-[#F97316]" />
            <span className="text-xs font-bold">{xp} XP</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-white hover:bg-white/10 focus:outline-none"
            aria-label="منوی موبایل"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#4F46E5] border-t border-white/10 p-4 shadow-xl md:hidden">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
            <div className="h-9 w-9 rounded-full bg-[#F97316] flex items-center justify-center text-sm font-bold text-white">
              س
            </div>
            <div>
              <p className="text-sm font-bold text-white">سارا (مدیر مارکتینگ)</p>
              <p className="text-xs text-white/75">بدون نیاز به کدنویسی</p>
            </div>
          </div>
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentTab?.(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-start px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#F97316] text-white font-bold"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    <OrganizationServices business={"هوش مصنوعی"} />
</header>
  );
};
