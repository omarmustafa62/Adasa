import { Link, Navigate, useParams } from "react-router-dom";
import ArticleCard from "../../components/ArticleCard/ArticleCard";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import Icon from "../../components/Icon/Icon";
import { posts, formatDate } from "../../data/posts";

export default function BlogDetails() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  if (!post) return <Navigate to="/404" replace />;

  const relatedPosts = posts
    .filter((item) => item.category === post.category && item.id !== post.id)
    .slice(0, 3);

  return (
    <main className="bg-zinc-950">
      <section className="relative">
        <img src={post.image} alt={post.title} className="h-[520px] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-6 pb-12 sm:px-8">
            <p className="mb-5 inline-flex rounded-full bg-zinc-900/80 px-4 py-2 text-sm text-zinc-300 backdrop-blur">
              <Link to="/" className="hover:text-orange-500">الرئيسية</Link>
              <Icon name="chevronLeft" className="mx-2 h-4 w-4 text-zinc-500" />
              <Link to="/blog" className="hover:text-orange-500">المدونة</Link>
              <Icon name="chevronLeft" className="mx-2 h-4 w-4 text-zinc-500" />
              <span className="text-orange-500">{post.category}</span>
            </p>

            <span className="rounded-full bg-orange-500 px-4 py-1.5 text-sm font-black text-white">
              {post.category}
            </span>

            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-zinc-300">
              <div className="flex items-center gap-3 rounded-2xl bg-zinc-900/80 p-3 backdrop-blur">
                <img src={post.author.avatar} alt={post.author.name} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-white">{post.author.name}</p>
                  <p className="text-sm text-zinc-400">{post.author.role}</p>
                </div>
              </div>
              <span>{formatDate(post.date)}</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1fr_320px]">
        <article>
          <div className="rounded-3xl border-r-4 border-orange-500 bg-orange-500/10 p-6 text-lg leading-9 text-zinc-200">
            {post.excerpt}
          </div>

          <div className="mt-8 space-y-5 text-lg leading-9 text-zinc-300">
            {post.content.split("\n\n").map((block, index) =>
              block.startsWith("## ") ? (
                <h2 key={index} className="pt-4 text-2xl font-black text-white">{block.replace("## ", "")}</h2>
              ) : (
                <p key={index}>{block}</p>
              )
            )}
          </div>

          {post.tags?.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-300">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between rounded-3xl border border-white/10 bg-zinc-900 p-6">
            <h3 className="font-black text-white">شارك المقال</h3>
            <div className="flex gap-2">
              {["twitter", "linkedin", "whatsapp", "link"].map((name) => (
                <span key={name} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#262626] bg-[#161616] text-neutral-400 transition hover:border-orange-500/30 hover:text-orange-500">
                  <Icon name={name} className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center gap-4 rounded-3xl border border-white/10 bg-zinc-900 p-6">
            <img src={post.author.avatar} alt={post.author.name} className="h-20 w-20 rounded-full object-cover" />
            <div>
              <h3 className="text-xl font-black text-white">{post.author.name}</h3>
              <p className="text-orange-500">{post.author.role}</p><p className="mt-2 leading-7 text-zinc-400">كاتب ومصور يشارك خبرته العملية في التصوير الفوتوغرافي.</p>
            </div>
          </div>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
            <h3 className="mb-4 font-black text-white">محتويات المقال</h3>
            <ol className="space-y-3 text-zinc-400">
              {post.content.split("\n\n").filter((b)=>b.startsWith("## ")).map((b,i)=>(
                <li key={i} className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded bg-zinc-950 text-sm font-black text-orange-500">{i+1}</span>{b.replace("## ","")}</li>
              ))}
            </ol>
            <div className="mt-5 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-zinc-950 p-3"><b className="block text-white">{post.readTime}</b><span className="text-xs">وقت القراءة</span></div>
              <div className="rounded-xl bg-zinc-950 p-3"><b className="block text-white">{formatDate(post.date)}</b><span className="text-xs">تاريخ النشر</span></div>
            </div>
          </div>

          <div className="rounded-3xl bg-orange-500 p-6 text-white">
            <h3 className="text-2xl font-black">هل أعجبك المقال؟</h3>
            <p className="mt-2 leading-7 text-orange-50">اكتشف المزيد من المقالات المفيدة في مدونتنا</p>
            <Link to="/blog" className="mt-3 block w-full rounded-full bg-zinc-950 py-3 text-center font-black text-white">
              تصفح المزيد
            </Link>
          </div>
        </aside>
      </section>

      {relatedPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-8">
          <SectionHeader
            eyebrow="مقالات ذات صلة"
            title="مقالات ذات صلة"
            linkText="عرض الكل"
            to="/blog"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <ArticleCard key={item.id} post={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
