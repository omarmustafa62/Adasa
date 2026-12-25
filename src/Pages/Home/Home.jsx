import { Link } from "react-router-dom";
import Hero from "../../components/Hero/Hero";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import ArticleCard from "../../components/ArticleCard/ArticleCard";
import Icon from "../../components/Icon/Icon";
import { posts, categories, formatDate } from "../../data/posts";

const categoryIcons = {
  إضاءة: "light",
  بورتريه: "user",
  "مناظر طبيعية": "mountain",
  تقنيات: "settings",
  معدات: "camera",
};

export default function Home() {
  const featuredPosts = posts.filter((post) => post.featured).slice(0, 3);
  const latestPosts = posts.slice(3, 6);

  return (
    <main className="bg-zinc-950">
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <SectionHeader
          eyebrow="مميز"
          title="مقالات مختارة"
          subtitle="محتوى منتقى لبدء رحلة تعلمك"
          linkText="عرض الكل"
          to="/blog"
        />

        <div className="space-y-6">
          {featuredPosts.map((post) => (
            <article key={post.id} className="grid overflow-hidden rounded-3xl border border-orange-500/30 bg-[#161616] md:grid-cols-2">
              <div className="relative min-h-[404px]">
                <img src={post.image} alt={post.title} className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute right-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-sm font-black text-white">مميز</span>
                <span className="absolute right-4 top-14 rounded-full bg-zinc-950/80 px-3 py-1 text-sm font-bold text-white">{post.category}</span>
              </div>
              <div className="flex flex-col p-7">
                <p className="flex items-center gap-3 text-sm font-bold text-orange-500">
                  <span className="rounded-full bg-orange-500/10 px-3 py-1">{post.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-zinc-400">
                    <Icon name="clock" className="h-4 w-4" />
                    {post.readTime}
                  </span>
                </p>
                <h3 className="mt-3 text-2xl font-black leading-snug text-white">{post.title}</h3>
                <p className="mt-3 line-clamp-3 leading-7 text-zinc-400">{post.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <div className="flex items-center gap-3">
                    <img src={post.author.avatar} alt={post.author.name} className="h-10 w-10 rounded-full object-cover" />
                    <div><p className="font-bold text-white">{post.author.name}</p><p className="text-sm text-zinc-500">{formatDate(post.date)}</p></div>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 font-black text-orange-500 hover:text-orange-400">
                    اقرأ المقال
                    <Icon name="arrowLeft" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-8">
        <SectionHeader
          eyebrow="التصنيفات"
          title="استكشف حسب الموضوع"
          subtitle="اعثر على محتوى مصمم حسب اهتماماتك"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            return (
              <Link
                key={category.name}
                to={`/blog?category=${category.name}`}
                className="rounded-2xl border border-white/10 bg-zinc-900 p-6 transition hover:-translate-y-1 hover:border-orange-500/50"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
                  <Icon name={categoryIcons[category.name] || "camera"} className="h-6 w-6" />
                </span>
                <h3 className="font-black text-white">{category.name}</h3>
                <p className="mt-1 text-sm text-zinc-500">{category.count} مقالة</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <SectionHeader
          eyebrow="الأحدث"
          title="أحدث المقالات"
          subtitle="محتوى جديد طازج من المطبعة"
          linkText="عرض جميع المقالات"
          to="/blog"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {latestPosts.map((post) => (
            <ArticleCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-8">
        <div className="rounded-[2rem] border border-orange-500/20 bg-zinc-900 p-8 text-center md:p-12">
          <h2 className="text-3xl font-black text-white">اشترك في نشرتنا الإخبارية</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-zinc-400">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

          <form className="mx-auto mt-7 flex max-w-lg overflow-hidden rounded-full border border-white/10 bg-zinc-950 p-1">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="min-w-0 flex-1 bg-transparent px-4 text-white outline-none placeholder:text-zinc-500"
            />
            <button className="rounded-full bg-orange-500 px-6 py-3 font-black text-white hover:bg-orange-400">
              اشترك الآن
            </button>
          </form>
          <p className="mt-5 text-sm text-zinc-400">انضم لـ +10,000 مصور · بدون إزعاج، إلغاء الاشتراك في أي وقت</p>
        </div>
      </section>
    </main>
  );
}
