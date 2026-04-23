interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  dark?: boolean;
  center?: boolean;
}

export default function SectionHeader({ title, subtitle, dark = false, center = false }: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${center ? 'text-center max-w-2xl mx-auto' : ''}`}>
      {subtitle && (
        <span className={`${dark ? 'text-brand-accent' : 'text-brand-gold'} uppercase tracking-[0.3em] font-bold text-[10px] mb-4 block`}>
          {subtitle}
        </span>
      )}
      <h2 className={`text-4xl md:text-6xl font-display font-medium leading-tight ${dark ? 'text-white' : 'text-brand-dark'}`}>
        {title}
      </h2>
      <div className={`h-[1px] w-24 bg-brand-gold mt-8 ${center ? 'mx-auto' : ''}`} />
    </div>
  );
}
