interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeading({ title, subtitle, light }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12 px-4">
      <div className="flex items-center justify-center gap-3 mb-3" aria-hidden="true">
        <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-gold/70" />
        <span className="text-gold text-xl" role="img">✦</span>
        <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-gold/70" />
      </div>
      <h2
        className={`font-ruqaa text-3xl sm:text-4xl lg:text-5xl leading-tight ${
          light ? 'text-ink' : 'text-gold'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-sm sm:text-base ${light ? 'text-sepia' : 'text-cream/60'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
