import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";

const categories = ["إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات"];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4 sm:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-xl font-bold text-white">ع</span>
            <span className="text-xl font-bold text-white">عدسة</span>
          </div>
          <p className="leading-7 text-zinc-400">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
          </p>
          <div className="mt-5 flex gap-2">
            {["twitter", "github", "linkedin"].map((name) => (
              <span key={name} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#262626] bg-[#161616] text-neutral-500 transition hover:border-transparent hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 hover:text-white">
                <Icon name={name} className="h-5 w-5" />
              </span>
            ))}
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#262626] bg-[#161616] text-neutral-500 transition hover:border-transparent hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 hover:text-white">
              <Icon name="youtube" className="h-5 w-5" />
            </span>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">استكشف</h3>
          <ul className="space-y-3 text-zinc-400">
            <li><Link className="hover:text-orange-500" to="/">الرئيسية</Link></li>
            <li><Link className="hover:text-orange-500" to="/blog">المدونة</Link></li>
            <li><Link className="hover:text-orange-500" to="/about">من نحن</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">التصنيفات</h3>
          <ul className="space-y-3 text-zinc-400">
            {categories.map((category) => (
              <li key={category}>
                <Link className="hover:text-orange-500" to={`/blog?category=${category}`}>
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">ابقى على اطلاع</h3>
          <p className="mb-4 leading-7 text-zinc-400">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <form className="space-y-3">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-white outline-none placeholder:text-zinc-500"
            />
            <button className="w-full rounded-xl bg-orange-500 px-5 py-3 font-black text-white hover:bg-orange-400">
              اشترك
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-zinc-500">
        © 2026 عدسة. صنع بكل <span className="text-orange-500">❤</span> جميع الحقوق محفوظة. <Link className="hover:text-orange-500" to="/privacy">سياسة الخصوصية</Link> · <Link className="hover:text-orange-500" to="/terms">شروط الخدمة</Link>
      </div>
    </footer>
  );
}
