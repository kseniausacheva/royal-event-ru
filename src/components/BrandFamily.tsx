import { useId } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useLocalizedPath } from '../hooks/useLocalizedPath';
import { brandStory } from '../content/brand-story';

interface BrandFamilyProps {
  compact?: boolean;
}

const BrandFamily = ({ compact = false }: BrandFamilyProps) => {
  const { language } = useLanguage();
  const lp = useLocalizedPath();
  const content = brandStory[language];
  const { family } = content;
  const familyId = `brand-family-${useId()}`;
  const externalDescriptionId = `${familyId}-external`;

  return (
    <section
      aria-labelledby={`${familyId}-title`}
      className={`relative overflow-hidden border-y border-[#8683D0]/15 bg-[#100D18] px-6 ${compact ? 'py-20 sm:py-24' : 'py-16 sm:py-20'}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative isolate mb-10 sm:mb-12">
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 260 220"
            fill="none"
            className="pointer-events-none absolute -right-4 -top-4 -z-10 hidden h-52 w-64 opacity-60 lg:block"
          >
            <circle cx="131" cy="109" r="78" stroke="#8683D0" strokeWidth="1" />
            <circle cx="131" cy="109" r="52" stroke="#B495DD" strokeWidth="1" />
            <path d="M53 109H209M131 31V187" stroke="#8683D0" strokeOpacity=".45" />
            <rect x="94" y="72" width="74" height="74" rx="18" transform="rotate(-18 131 109)" fill="#8683D0" fillOpacity=".18" stroke="#B495DD" />
            <circle cx="190" cy="58" r="17" fill="#C3E850" />
            <circle cx="66" cy="153" r="11" fill="#E3A8EA" />
            <circle cx="162" cy="181" r="6" fill="#F2F2F2" />
          </svg>

          <p className="text-[#C3E850] text-[11px] font-semibold uppercase tracking-[0.2em] mb-5">
            {family.eyebrow}
          </p>
          <h2
            id={`${familyId}-title`}
            className="max-w-[21ch] font-display font-bold text-[clamp(1.7rem,3.4vw,3.2rem)] leading-[1.2] tracking-[-0.035em] text-[#F2F2F2]"
          >
            {family.title}
          </h2>
          <p className="max-w-2xl mt-6 text-base sm:text-lg leading-relaxed text-[#F2F2F2]/70">
            {family.lead}
          </p>

          {compact && (
            <Link
              to={lp('/about#history')}
              className="group mt-7 inline-flex items-center gap-3 rounded-sm text-sm font-semibold text-[#F2F2F2] transition-colors hover:text-[#C3E850] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C3E850]"
            >
              <span className="border-b border-current/40 pb-1">{family.storyLinkLabel}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          )}
        </div>

        <span id={externalDescriptionId} className="sr-only">
          {language === 'ru' ? 'Откроется в новой вкладке' : 'Opens in a new tab'}
        </span>

        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${compact ? 'xl:grid-cols-4' : ''}`}>
          {content.brands.map((brand, index) => {
            const headingId = `${familyId}-${brand.id}`;
            const isRoundLogo = brand.logoVariant === 'round';
            const isStudioLogo = brand.logoVariant === 'studio';
            const cardClassName = 'group relative flex h-full min-h-[19rem] flex-col overflow-hidden rounded-[24px] border border-[#F2F2F2]/10 bg-[#F2F2F2]/[0.025] p-6 sm:p-7 text-left transition-colors hover:border-[color:var(--brand-accent)] hover:bg-[#F2F2F2]/[0.045] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--brand-accent)]';
            const cardContent = (
              <>
                <span aria-hidden="true" className="absolute left-6 right-6 top-0 h-[2px] bg-[color:var(--brand-accent)]" />
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-[10px] leading-relaxed text-[#F2F2F2]/50">
                    {brand.external ? family.externalLabel : family.currentLabel}
                  </span>
                  <span aria-hidden="true" className="text-xs tabular-nums text-[color:var(--brand-accent)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className={`mb-6 flex shrink-0 items-center justify-center rounded-xl p-2 ${compact ? 'h-32' : 'h-36'} ${isStudioLogo ? 'bg-[#16151D]' : 'bg-[#F2F2F2]'}`}>
                  {isStudioLogo ? (
                    <div className="flex max-w-full items-center justify-center gap-3">
                      <img
                        src={brand.logo}
                        alt={brand.logoAlt}
                        loading="lazy"
                        decoding="async"
                        width={56}
                        height={56}
                        className="h-14 w-14 shrink-0 object-contain"
                      />
                      {brand.logoWordmark && (
                        <span aria-hidden="true" className="font-manrope text-lg font-semibold leading-none tracking-[-0.025em] whitespace-nowrap text-[#F2F2F2]">
                          {brand.logoWordmark}
                        </span>
                      )}
                    </div>
                  ) : (
                    <img
                      src={brand.logo}
                      alt={brand.logoAlt}
                      loading="lazy"
                      decoding="async"
                      className={isRoundLogo
                        ? 'h-[88px] w-[88px] shrink-0 rounded-full object-contain'
                        : 'h-full max-h-[112px] w-full max-w-[200px] object-contain'}
                    />
                  )}
                </div>
                <p className="text-[11px] font-semibold tracking-[0.06em] text-[color:var(--brand-accent)] mb-3">
                  {brand.label}
                </p>
                <h3 id={headingId} style={{ overflowWrap: 'anywhere' }} className="font-manrope text-xl sm:text-[22px] leading-snug font-bold tracking-[-0.025em] text-[#F2F2F2]">
                  {brand.name}
                </h3>
                <p className="mt-4 mb-7 text-sm leading-7 text-[#F2F2F2]/70">{brand.description}</p>
                <span className="mt-auto flex items-center justify-between gap-4 border-t border-[#F2F2F2]/10 pt-5 text-xs font-semibold text-[#F2F2F2]">
                  <span>{family.brandLinkLabel}</span>
                  {brand.external
                    ? <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[color:var(--brand-accent)]" />
                    : <ArrowRight aria-hidden="true" className="h-4 w-4 text-[color:var(--brand-accent)] transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />}
                </span>
              </>
            );

            return (
              <article key={brand.id} style={{ '--brand-accent': brand.accent } as CSSProperties}>
                {brand.external ? (
                  <a
                    href={brand.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-labelledby={headingId}
                    aria-describedby={externalDescriptionId}
                    className={cardClassName}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <Link to={lp(brand.href)} aria-labelledby={headingId} className={cardClassName}>
                    {cardContent}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BrandFamily;
