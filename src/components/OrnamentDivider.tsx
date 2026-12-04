interface OrnamentDividerProps {
  light?: boolean;
}

export default function OrnamentDivider({ light }: OrnamentDividerProps) {
  const c = light ? 'text-sepia' : 'text-gold/70';
  const line = light ? 'via-sepia/50' : 'via-gold/50';
  return (
    <div className={`flex items-center justify-center gap-3 py-6 ${c}`} aria-hidden="true">
      <span className={`h-px w-20 bg-gradient-to-r from-transparent ${line}`} />
      <span className="text-sm tracking-[0.6em]">❧</span>
      <span className="text-xs">✦</span>
      <span className="text-sm tracking-[0.6em]">☙</span>
      <span className={`h-px w-20 bg-gradient-to-l from-transparent ${line}`} />
    </div>
  );
}
