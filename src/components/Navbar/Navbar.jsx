import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import BrandMark from "../BrandMark/BrandMark";
import Icon from "../Icon/Icon";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
        : "text-neutral-400 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#262626] bg-[#0a0a0a]/95 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="group flex items-center gap-3" aria-label="عدسة - الرئيسية">
            <BrandMark className="h-12 w-12 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105" />
            <span className="flex flex-col">
              <span className="text-xl font-bold leading-6 text-white">عدسة</span>
              <span className="hidden text-xs tracking-wide text-orange-400/80 sm:block">
                عالم التصوير الفوتوغرافي
              </span>
            </span>
          </Link>

          <nav className="hidden items-center rounded-full border border-[#262626] bg-[#161616] p-1.5 md:flex">
            <NavLink to="/" className={linkClass}>الرئيسية</NavLink>
            <NavLink to="/blog" className={linkClass}>المدونة</NavLink>
            <NavLink to="/about" className={linkClass}>من نحن</NavLink>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/blog"
              aria-label="ابحث في المقالات"
              className="rounded-xl border border-transparent p-3 text-neutral-500 transition-all duration-300 hover:border-[#262626] hover:bg-[#161616] hover:text-orange-500"
            >
              <Icon name="search" className="h-5 w-5" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
            >
              ابدأ القراءة
            </Link>
          </div>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent p-3 text-neutral-400 transition-all duration-300 hover:border-[#262626] hover:bg-[#161616] hover:text-white md:hidden"
          >
            <Icon name={menuOpen ? "close" : "list"} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#262626] bg-[#0a0a0a] px-4 py-3 md:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 rounded-2xl border border-[#262626] bg-[#161616] p-4">
            <NavLink to="/" onClick={() => setMenuOpen(false)} className={linkClass}>الرئيسية</NavLink>
            <NavLink to="/blog" onClick={() => setMenuOpen(false)} className={linkClass}>المدونة</NavLink>
            <NavLink to="/about" onClick={() => setMenuOpen(false)} className={linkClass}>من نحن</NavLink>
            <Link
              to="/blog"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 px-8 py-4 text-sm font-semibold text-white"
            >
              ابدأ القراءة
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
