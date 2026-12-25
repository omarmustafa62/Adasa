import { Link } from "react-router-dom";
import { formatDate } from "../../data/posts";
import Icon from "../Icon/Icon";

export default function ArticleCard({ post, view = "grid" }) {
  const isList = view === "list";

  return (
    <article
      className={`group overflow-hidden rounded-3xl border border-[#262626] bg-[#161616] transition-all duration-500 hover:border-orange-500/30 ${
        isList ? "flex flex-col md:flex-row" : ""
      }`}
    >
      <Link
        to={`/blog/${post.slug}`}
        className={`img-zoom relative block ${isList ? "md:w-80 md:shrink-0" : ""}`}
      >
        <div className={`relative overflow-hidden ${isList ? "h-52 md:h-full md:min-h-52" : "h-52"}`}>
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-4 top-4 rounded-full border border-[#333] bg-[#0a0a0a]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {post.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col bg-[#161616] p-6">
        <div className="mb-3 flex items-center gap-3 text-sm text-neutral-500">
          <span className="flex items-center gap-1">
            <Icon name="clock" className="h-4 w-4" />
            {post.readTime}
          </span>
          <span className="h-1 w-1 rounded-full bg-neutral-600" />
          <span>{formatDate(post.date)}</span>
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-tight text-white transition-colors duration-300 group-hover:text-orange-500">
            {post.title}
          </h3>
        </Link>

        <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-neutral-400">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-12 w-12 rounded-full object-cover shadow-md ring-2 ring-[#262626]"
              />
              <span className="absolute -bottom-1 -left-1 h-4 w-4 rounded-full border-2 border-[#161616] bg-orange-500" />
            </div>
            <p className="text-sm font-semibold text-white">{post.author.name}</p>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 transition-all duration-300 group-hover:gap-3"
          >
            اقرأ المقال
            <Icon name="arrowLeft" className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
