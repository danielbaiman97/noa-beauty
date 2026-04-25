type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "start";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={`mx-auto max-w-3xl ${
        align === "center" ? "text-center" : "text-start"
      }`}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold tracking-[0.22em] text-[#b47a6d]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold leading-tight text-[#3d2a22] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-[#765d51] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
