/** Full-width page band with an optional eyebrow, heading and intro. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "white",
  className = "",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: React.ReactNode;
  tone?: "white" | "paper" | "dark";
  className?: string;
  children: React.ReactNode;
}) {
  const toneClass =
    tone === "dark" ? "bg-navy text-slate-200" : tone === "paper" ? "border-y border-line bg-cream" : "bg-white";
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`cv-auto ${toneClass} ${className}`}>
      <div className="container-page py-14 sm:py-20">
        {(eyebrow || title || intro) && (
          <div className="max-w-2xl">
            {eyebrow && <p className={`eyebrow ${tone === "dark" ? "text-orange-300" : ""}`}>{eyebrow}</p>}
            {title && (
              <h2
                id={headingId}
                className={`mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-[2.25rem] ${tone === "dark" ? "text-white" : "text-ink"}`}
              >
                {title}
              </h2>
            )}
            {intro && <div className={`mt-4 text-lg leading-relaxed ${tone === "dark" ? "text-slate-300" : "text-muted"}`}>{intro}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
