import { Link } from "react-router-dom";
import Icon from "../../components/Icon/Icon";

export default function NotFound() {
  return (
    <main className="relative overflow-hidden bg-[#0a0a0a] px-8 py-28 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,.15),transparent_45%)]" />
      <div className="relative mx-auto max-w-3xl">
        <p className="bg-gradient-to-l from-orange-500 to-amber-500 bg-clip-text text-[150px] font-black leading-none text-transparent">404</p>
        <Icon name="camera" className="mx-auto mt-4 h-14 w-14 text-zinc-600" />
        <h1 className="mt-4 text-4xl font-black text-white">عفواً! الصفحة غير موجودة</h1>
        <p className="mt-3 text-zinc-400">الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-full bg-gradient-to-l from-orange-500 to-orange-600 px-6 py-3 font-black text-white">الذهاب للرئيسية</Link>
          <Link to="/blog" className="rounded-full border border-white/15 px-6 py-3 font-black text-white">تصفح المقالات</Link>
        </div>
        <p className="mt-10 text-zinc-400">قد تجد هذه مفيدة: <Link className="text-orange-500" to="/blog">المدونة</Link> • <Link className="text-orange-500" to="/about">من نحن</Link> • <Link className="text-orange-500" to="/privacy">الخصوصية</Link></p>
      </div>
    </main>
  );
}
