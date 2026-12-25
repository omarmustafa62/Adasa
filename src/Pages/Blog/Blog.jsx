import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ArticleCard from "../../components/ArticleCard/ArticleCard";
import Icon from "../../components/Icon/Icon";
import { posts } from "../../data/posts";

const ALL_CATEGORIES = "جميع المقالات";
const categories = [ALL_CATEGORIES, "إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"];
const POSTS_PER_PAGE = 6;

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const category = searchParams.get("category") || ALL_CATEGORIES;

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = category === ALL_CATEGORIES || post.category === category;
      const text = `${post.title} ${post.excerpt} ${post.content} ${post.category} ${post.tags?.join(" ") || ""}`.toLowerCase();
      return matchesCategory && text.includes(search.toLowerCase());
    });
  }, [search, category]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const currentPosts = filteredPosts.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  function resetFilters() {
    setSearch("");
    setSearchParams({});
    setPage(1);
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-yellow-500/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="section-label">
            <Icon name="newspaperOutline" className="h-4 w-4" />
            مدونتنا
          </span>
          <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            استكشف <span className="gradient-text">مقالاتنا</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xl leading-relaxed text-neutral-400">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      <div className="sticky top-20 z-40 border-b border-[#262626] bg-[#0a0a0a]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <label className="relative block w-full md:w-80">
              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="ابحث في المقالات..."
                className="input-dark w-full px-5 py-3 pr-12"
              />
              <Icon name="search" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />
            </label>

            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setSearchParams(item === ALL_CATEGORIES ? {} : { category: item });
                    setPage(1);
                  }}
                  aria-pressed={category === item}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    category === item
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                      : "border border-[#262626] bg-[#161616] text-neutral-400 hover:border-orange-500/30"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl scroll-mt-[146px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-neutral-400">
            عرض <span className="font-bold text-white">{filteredPosts.length}</span> {filteredPosts.length === 1 ? "مقالة" : "مقالات"}
          </p>
          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-xl border border-[#262626] bg-[#161616] p-1">
              <button
                type="button"
                title="عرض شبكي"
                aria-label="عرض شبكي"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
                className={`rounded-lg p-2 transition-all duration-300 ${view === "grid" ? "bg-orange-500 text-white" : "text-neutral-400 hover:text-white"}`}
              >
                <Icon name="grid" className="h-5 w-5" />
              </button>
              <button
                type="button"
                title="عرض قائمة"
                aria-label="عرض قائمة"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
                className={`rounded-lg p-2 transition-all duration-300 ${view === "list" ? "bg-orange-500 text-white" : "text-neutral-400 hover:text-white"}`}
              >
                <Icon name="list" className="h-5 w-5" />
              </button>
            </div>
            {(search || category !== ALL_CATEGORIES) && (
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1 text-sm text-neutral-500 transition-colors hover:text-orange-500"
              >
                <Icon name="close" className="h-4 w-4" />
                مسح الفلاتر
              </button>
            )}
          </div>
        </div>

        {currentPosts.length ? (
          <div className={view === "grid" ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-6"}>
            {currentPosts.map((post) => (
              <ArticleCard key={post.id} post={post} view={view} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-[#262626] bg-[#161616] p-12 text-center">
            <Icon name="search" className="mx-auto h-10 w-10 text-neutral-500" />
            <h2 className="mt-4 text-2xl font-bold text-white">لا توجد مقالات</h2>
            <p className="mt-2 text-neutral-400">جرّب كلمة بحث أو تصنيف مختلف</p>
            <button
              onClick={resetFilters}
              className="mt-6 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 font-semibold text-white"
            >
              إعادة تعيين الفلاتر
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            <button
              disabled={page === 1}
              aria-label="الصفحة السابقة"
              onClick={() => setPage((current) => Math.max(current - 1, 1))}
              className="rounded-xl border border-[#262626] bg-[#161616] p-3 text-white transition-all disabled:opacity-40"
            >
              <Icon name="arrowRight" />
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <button
                key={number}
                onClick={() => setPage(number)}
                aria-label={`الصفحة ${number}`}
                aria-current={page === number ? "page" : undefined}
                className={`rounded-xl border px-4 py-3 font-semibold transition-all ${page === number ? "border-orange-500 bg-orange-500 text-white" : "border-[#262626] bg-[#161616] text-neutral-400 hover:border-orange-500/40 hover:text-white"}`}
              >
                {number}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              aria-label="الصفحة التالية"
              onClick={() => setPage((current) => Math.min(current + 1, totalPages))}
              className="rounded-xl border border-[#262626] bg-[#161616] p-3 text-white transition-all disabled:opacity-40"
            >
              <Icon name="arrowLeft" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
