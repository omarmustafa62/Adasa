const sections = [
  ["الموافقة على الشروط", "بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها."],
  ["رخصة الاستخدام", "يُمنح الإذن للوصول المؤقت إلى المواد على موقع عدسة للعرض الشخصي غير التجاري فقط، ولا يجوز تعديل المواد أو نسخها أو استخدامها تجارياً."],
  ["إخلاء المسؤولية", "المواد الموجودة على موقع عدسة مقدمة على أساس «كما هي» دون أي ضمانات صريحة أو ضمنية."],
  ["القيود", "لن يكون عدسة أو مورديه مسؤولين عن أي أضرار ناتجة عن استخدام أو عدم القدرة على استخدام المواد على الموقع."],
  ["محتوى المستخدم", "إذا نشرت محتوى على موقعنا فأنت تمنحنا ترخيصاً غير حصري لاستخدامه، ويجب ألا ينتهك حقوق الآخرين أو القوانين."],
  ["التعديلات", "قد يراجع عدسة شروط الخدمة هذه في أي وقت دون إشعار، وباستخدامك الموقع توافق على النسخة الحالية."],
  ["معلومات الاتصال", "للتواصل بخصوص شروط الخدمة: omarmustafa62.github.io/Portfolio"],
];
export default function Terms() {
  return (
    <main className="mx-auto max-w-4xl px-8 py-20">
      <h1 className="text-4xl font-black text-white">شروط <span className="text-orange-500">الخدمة</span></h1>
      <div className="mt-10 space-y-8">
        {sections.map(([title, text], i) => (
          <section key={title}>
            <h2 className="flex items-center gap-3 text-2xl font-black text-white"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/15 text-orange-500">{i + 1}</span>{title}</h2>
            <p className="mt-3 leading-9 text-zinc-400">{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
