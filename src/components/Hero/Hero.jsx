import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import { stats, formatNumber } from "../../data/posts";

const statCards = [
  { icon: "newspaper", value: formatNumber(stats.posts), label: "مقالة" },
  { icon: "folder", value: formatNumber(stats.categories), label: "تصنيف" },
  { icon: "pencil", value: formatNumber(stats.authors), label: "كاتب" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-yellow-500/5 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/5 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="section-label mb-8">
            <span className="text-sm font-medium text-neutral-300">مرحباً بك في عدسة</span>
          </span>

          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            اكتشف <span className="gradient-text">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-neutral-400 md:text-2xl">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="mb-16 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/blog"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>استكشف المقالات</span>
              <Icon name="arrowLeft" className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#333] px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-orange-500 hover:bg-orange-500/10 hover:text-orange-500"
            >
              <Icon name="info" className="h-5 w-5" />
              <span>اعرف المزيد</span>
            </Link>
          </div>

          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-3 md:gap-4">
            {statCards.map((stat) => (
              <div key={stat.label} className="glass-card p-4 transition-transform duration-300 hover:scale-105">
                <Icon name={stat.icon} className="mb-1 h-6 w-6 text-orange-500" />
                <p className="gradient-text text-2xl font-bold md:text-3xl">{stat.value}</p>
                <p className="text-sm text-neutral-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
