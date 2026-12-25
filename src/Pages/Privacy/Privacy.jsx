const sections = [
  ["مقدمة", "مرحباً بك في عدسة. نحن نحترم خصوصيتك وملتزمون بحماية بياناتك الشخصية وتوضيح حقوق الخصوصية الخاصة بك."],
  ["المعلومات التي نجمعها", "بيانات الهوية والاتصال والبيانات التقنية وبيانات الاستخدام، مثل الاسم والبريد الإلكتروني وعنوان IP ونوع المتصفح."],
  ["كيف نستخدم معلوماتك", "لتقديم خدمتنا والحفاظ عليها، وإخطارك بالتغييرات، وتقديم الدعم، وتحسين الخدمة، واكتشاف المشاكل التقنية ومعالجتها."],
  ["ملفات تعريف الارتباط", "نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتتبع النشاط على موقعنا، ويمكنك توجيه متصفحك لرفضها."],
  ["أمان البيانات", "وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك أو استخدامها أو الوصول إليها بشكل غير مصرح به."],
  ["حقوقك", "يمكنك طلب الوصول إلى بياناتك أو تصحيحها أو مسحها أو تقييد معالجتها أو الاعتراض عليها وسحب الموافقة."],
  ["تواصل معنا", "إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يمكنك التواصل من خلال صفحة المطوّر: omarmustafa62.github.io/Portfolio"],
];
export default function Privacy() {
  return (
    <main className="mx-auto max-w-4xl px-8 py-20">
      <h1 className="text-4xl font-black text-white">سياسة <span className="text-orange-500">الخصوصية</span></h1>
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
