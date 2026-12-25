import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function NewsletterForm({ variant = "inline" }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);

  const isInline = variant === "inline";

  function handleSubmit(event) {
    event.preventDefault();

    if (!EMAIL_PATTERN.test(email.trim())) {
      setMessage({ type: "error", text: "اكتب بريد إلكتروني صحيح، مثال: name@example.com" });
      return;
    }

    setMessage({
      type: "success",
      text: "شكرًا! البريد صحيح — النسخة دي تجريبية ومفيش نشرة بتتبعت.",
    });
    setEmail("");
  }

  return (
    <div className={isInline ? "mx-auto mt-7 max-w-lg" : ""}>
      <form
        onSubmit={handleSubmit}
        noValidate
        className={isInline ? "flex overflow-hidden rounded-full border border-white/10 bg-zinc-950 p-1" : "space-y-3"}
      >
        <label htmlFor={isInline ? "newsletter-email-inline" : "newsletter-email-footer"} className="sr-only">
          البريد الإلكتروني
        </label>
        <input
          id={isInline ? "newsletter-email-inline" : "newsletter-email-footer"}
          type="email"
          name="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setMessage(null);
          }}
          placeholder="أدخل بريدك الإلكتروني"
          aria-invalid={message?.type === "error"}
          className={
            isInline
              ? "min-w-0 flex-1 bg-transparent px-4 text-white outline-none placeholder:text-zinc-500"
              : "w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-white outline-none placeholder:text-zinc-500"
          }
        />
        <button
          type="submit"
          className={
            isInline
              ? "rounded-full bg-orange-500 px-6 py-3 font-black text-white hover:bg-orange-400"
              : "w-full rounded-xl bg-orange-500 px-5 py-3 font-black text-white hover:bg-orange-400"
          }
        >
          {isInline ? "اشترك الآن" : "اشترك"}
        </button>
      </form>

      <p
        aria-live="polite"
        className={`mt-2 min-h-5 text-sm ${message?.type === "error" ? "text-red-400" : "text-emerald-400"}`}
      >
        {message?.text || ""}
      </p>
    </div>
  );
}
