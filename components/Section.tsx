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
    tone === "dark" ? "bg-stone-900 text-stone-200" : tone === "paper" ? "border-y border-line bg-paper" : "bg-white";
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`${toneClass} ${className}`}>
      <div className="container-page py-14 sm:py-20">
        {(eyebrow || title || intro) && (
          <div className="max-w-2xl">
            {eyebrow && <p className={`eyebrow ${tone === "dark" ? "text-amber-400" : ""}`}>{eyebrow}</p>}
            {title && (
              <h2
                id={headingId}
                className={`mt-2 text-2xl font-semibold tracking-tight sm:text-3xl ${tone === "dark" ? "text-white" : "text-ink"}`}
              >
                {title}
              </h2>
            )}
            {intro && <div className={`mt-3 text-lg ${tone === "dark" ? "text-stone-300" : "text-stone-600"}`}>{intro}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
