
type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.18em] text-forest">
          {eyebrow}
        </p>
      )}

      <h2 className="text-[clamp(1.75rem,4vw,2.625rem)] font-semibold leading-tight text-charcoal">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-muted sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
