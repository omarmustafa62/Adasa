import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";

export default function SectionHeader({ eyebrow, title, subtitle, linkText, to }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-2 flex items-center gap-2 text-sm font-black text-orange-500">
          <span className="h-2 w-2 rounded-full bg-orange-500" />
          {eyebrow}
        </p>
        <h2 className="text-3xl font-black text-white md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-2 text-zinc-400">{subtitle}</p>}
      </div>

      {linkText && (
        <Link to={to} className="font-black text-orange-500 hover:text-orange-400">
          <span className="inline-flex items-center gap-2">
            {linkText}
            <Icon name="arrowLeft" className="h-4 w-4" />
          </span>
        </Link>
      )}
    </div>
  );
}
