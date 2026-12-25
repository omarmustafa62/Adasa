import { Link } from "react-router-dom";
import { posts, stats, formatNumber } from "../../data/posts";
import Icon from "../../components/Icon/Icon";

const statCards = [
  { icon: "newspaper", value: formatNumber(stats.posts), label: "مقالة منشورة" },
  { icon: "folder", value: formatNumber(stats.categories), label: "تصنيف" },
  { icon: "pencil", value: formatNumber(stats.authors), label: "كاتب" },
];

const values = [
  { icon: "book", title: "الجودة أولاً", text: "محتوى مدروس ومكتوب بخبرة" },
  { icon: "camera", title: "تركيز عملي", text: "أمثلة واقعية يمكنك تطبيقها اليوم" },
  { icon: "users", title: "المجتمع", text: "تعلم مع آلاف المصورين" },
  { icon: "settings", title: "دائماً محدث", text: "أحدث الاتجاهات وأفضل الممارسات" },
];

export default function About() {
  const authors = [...new Map(posts.map((post) => [post.author.name, post.author])).values()].slice(0, 6);

  return (
    <main className="bg-zinc-950">
      <section className="relative overflow-hidden bg-[#0b0a09] bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:54px_54px] px-6 pb-12 pt-[84px] text-center">
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-sm font-bold text-orange-500">
            <span>من نحن</span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500/60" />
            </span>
          </span>
          <h1 className="mt-7 text-4xl font-black leading-tight text-white md:text-5xl">
          مهمتنا هي <span className="text-orange-500">الإعلام والإلهام</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[700px] text-base leading-[30px] text-zinc-400 md:text-lg">
          مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

        <div className="mx-auto mt-8 grid max-w-[800px] grid-cols-3 gap-3">
          {statCards.map((stat) => (
            <div key={stat.label} className="flex h-[126px] flex-col items-center justify-center rounded-[22px] border border-white/[0.08] bg-[#141414] px-3">
              <Icon name={stat.icon} className="mb-2 h-6 w-6 text-orange-500" />
              <p className="text-2xl font-black text-amber-500">{stat.value}</p>
              <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center text-4xl font-black text-white">قيمنا</h2><p className="mb-8 mt-2 text-center text-zinc-400">المبادئ التي توجه كل ما نقوم بإنشائه</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="rounded-3xl border border-white/10 bg-zinc-900 p-6 text-center">
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/15 text-2xl text-orange-500">
                <Icon name={value.icon} className="h-6 w-6" />
              </span>
              <h3 className="font-black text-white">{value.title}</h3>
              <p className="mt-2 leading-7 text-zinc-400">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-center font-black text-orange-500">فريقنا</p><h2 className="mt-2 text-center text-4xl font-black text-white">تعرف على كتابنا</h2><p className="mb-8 mt-2 text-center text-zinc-400">فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <div key={author.name} className="rounded-3xl border border-white/10 bg-zinc-900 p-6 text-center">
              <img src={author.avatar} alt={author.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
              <h3 className="mt-4 font-black text-white">{author.name}</h3>
              <p className="text-sm text-orange-500">{author.role}</p>
              <div className="mt-4 flex justify-center gap-2">
                {["twitter", "github", "linkedin"].map((name) => (
                  <span key={name} className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#262626] bg-[#161616] text-neutral-500 transition hover:border-orange-500/30 hover:text-orange-500">
                    <Icon name={name} className="h-4 w-4" />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-[2rem] bg-orange-500 p-10 text-center text-white">
          <h2 className="text-3xl font-black">لديك أسئلة؟ دعنا نتحدث!</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-orange-50">نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.</p><div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/blog" className="rounded-full bg-white px-6 py-3 font-black text-orange-600">
              تصفح المقالات
            </Link>
            <Link to="/about" className="rounded-full bg-zinc-950 px-6 py-3 font-black text-white">تواصل معنا</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
