type PlaceholderImageProps = {
  label: string;
  className?: string;
};

export function PlaceholderImage({
  label,
  className = "",
}: PlaceholderImageProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-white/70 bg-[linear-gradient(135deg,#f7ddd5_0%,#fff8f3_45%,#d9b7a5_100%)] shadow-[0_24px_70px_rgba(84,55,45,0.14)] ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.75),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(111,70,56,0.16),transparent_34%)]" />
      <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/60 bg-white/55 px-5 py-4 text-sm font-semibold text-[#6f4638] backdrop-blur">
        {label}
      </div>
    </div>
  );
}
