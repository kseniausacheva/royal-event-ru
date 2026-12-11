import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useLocalizedPath } from '../hooks/useLocalizedPath';
import { brandStory } from '../content/brand-story';
import BrandFamily from '../components/BrandFamily';
import TidsRecognition from '../components/TidsRecognition';
import SEO from '../components/SEO';

const About = () => {
  const { t, language } = useLanguage();
  const lp = useLocalizedPath();
  const story = brandStory[language];
  const projects = ['top-xp', 'alfa-bank-egypt', 'carlsberg'].flatMap((id) => {
    const project = t.cases.items.find((item) => item.id === id);
    return project ? [project] : [];
  });

  return (
    <div className="min-h-screen bg-royal-black text-white pt-28 sm:pt-36">
      <SEO title={t.aboutPage.seo.title} description={t.aboutPage.seo.description} image="/about/ksenia-navy-original-restored.webp" />
      <section id="history" className="scroll-mt-28 px-6 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <p className="text-[#C3E850] text-xs font-semibold uppercase tracking-[0.18em] mb-6">{story.eyebrow}</p>
            <h1 style={{ overflowWrap: 'anywhere' }} className="font-display font-bold text-[clamp(1.625rem,5vw,4.8rem)] tracking-[-0.04em] leading-[1.14] mb-7">{story.title}</h1>
            <p className="text-base sm:text-xl leading-relaxed text-white/75 max-w-2xl">{story.intro}</p>
            <p className="mt-10 sm:mt-12 border-l-2 border-[#8683D0] pl-6 sm:pl-8 font-serif italic text-2xl sm:text-3xl leading-snug text-[#E3A8EA]">{story.manifesto}</p>
          </div>
          <figure className="lg:col-span-5 max-w-[412px] w-full mx-auto">
            <img src="/about/ksenia-navy-original-restored.webp" alt={`${story.founderName} — ${story.founderRole}`} width={1122} height={1402} decoding="async" className="w-full aspect-[4/5] object-cover object-center rounded-[28px] sm:rounded-[40px] border border-white/10" />
            <figcaption className="mt-4 text-sm text-white/60"><span className="block text-white font-semibold">{story.founderName}</span>{story.founderRole}</figcaption>
          </figure>
        </div>
      </section>

      <section id="iata-tids" aria-labelledby="tids-story-title" className="scroll-mt-28 px-6 py-16 sm:py-20 border-y border-royal-rule bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <h2 id="tids-story-title" className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-8">{story.tidsTitle}</h2>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-start">
            <TidsRecognition />
            <div className="space-y-5 text-base sm:text-lg leading-8 text-white/70">{story.tidsParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </div>
      </section>

      <section aria-label={story.eyebrow} className="px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto space-y-14 sm:space-y-20">
          {story.chapters.map((chapter, index) => (
            <article key={chapter.title} id={`story-chapter-${index + 1}`} aria-labelledby={`story-chapter-${index + 1}-title`} className="grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] gap-5 md:gap-14">
              <div>
                <span aria-hidden="true" className="block text-[#C3E850] text-xs tracking-[0.2em] mb-4">{String(index + 1).padStart(2, '0')}</span>
                <h2 id={`story-chapter-${index + 1}-title`} className="font-display font-bold text-xl sm:text-2xl leading-snug text-[#F2F2F2]">{chapter.title}</h2>
                {index === 2 && (
                  <figure data-story-partner-portrait className="mt-7 max-w-xs">
                    <img src="/about/ekaterina-editorial-portrait-20261211.webp" alt={story.partnerPortraitCaption} width={1122} height={1402} loading="lazy" decoding="async" className="w-full aspect-[4/5] object-cover rounded-[24px] border border-white/10" />
                    <figcaption className="mt-4 text-sm leading-6 text-white/55">{story.partnerPortraitCaption}</figcaption>
                  </figure>
                )}
              </div>
              <div className="space-y-5 text-base sm:text-lg leading-8 text-white/70">
                {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {index === 2 && (
                  <figure data-story-partnership-portrait className="pt-3">
                    <img src="/about/ksenia-ekaterina-real-partnership.webp" alt={story.partnershipPortraitCaption} width={810} height={540} loading="lazy" decoding="async" className="w-full aspect-[3/2] object-cover rounded-[24px] border border-white/10" />
                    <figcaption className="mt-4 text-sm leading-6 text-white/55">{story.partnershipPortraitCaption}</figcaption>
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="story-timeline-title" className="px-6 py-16 sm:py-24 bg-[#8683D0]/[0.07] border-y border-[#8683D0]/20">
        <div className="max-w-7xl mx-auto">
          <h2 id="story-timeline-title" className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-12">{story.timelineTitle}</h2>
          <ol className="grid sm:grid-cols-2 xl:grid-cols-5 gap-8">
            {story.timeline.map((item) => (
              <li key={item.year} className="border-t border-[#B495DD]/35 pt-6">
                <p className="font-display text-xl sm:text-2xl text-[#C3E850] mb-4">{item.year}</p>
                <h3 className="font-bold text-lg leading-snug mb-3">{item.title}</h3>
                <p className="text-sm leading-7 text-white/65">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight">{story.todayTitle}</h2>
            <p className="text-base sm:text-lg leading-8 text-white/70">{story.todayDescription}</p>
          </div>
        </div>
      </section>

      <BrandFamily />

      <section aria-labelledby="story-archive-title" className="px-6 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto">
          <h2 id="story-archive-title" className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-5">{story.archiveTitle}</h2>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-white/65 mb-10">{story.archiveLead}</p>
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            {story.archive.map((photo, index) => (
              <figure key={photo.image} className={index === 0 ? 'lg:row-span-2' : ''}>
                <img src={photo.image} alt={photo.caption} loading="lazy" decoding="async" style={{ objectPosition: photo.position }} className={`w-full object-cover rounded-[24px] border border-white/10 ${index === 0 ? 'aspect-[3/4]' : 'aspect-[16/10]'}`} />
                <figcaption className="text-sm leading-relaxed text-white/55 mt-4">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="story-team-title" className="px-6 pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto">
          <h2 id="story-team-title" className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-5">{story.teamTitle}</h2>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-white/65 mb-10">{story.teamLead}</p>
          <figure data-story-team-stage className="mb-12 sm:mb-16">
            <img src="/about/royal-event-team-stage-20261211.webp" alt={story.teamStageCaption} width={1672} height={941} loading="lazy" decoding="async" className="w-full aspect-video object-contain rounded-[24px] sm:rounded-[32px] border border-white/10" />
            <figcaption className="mt-4 text-sm leading-6 text-white/55">{story.teamStageCaption}</figcaption>
          </figure>
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-12">
            {t.team.ceos.map((ceo) => (
              <article key={ceo.name}>
                <img src={ceo.image} alt={ceo.name} loading="lazy" decoding="async" className="w-full aspect-[4/5] object-cover object-top rounded-[28px] border border-white/10 mb-6" />
                <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug mb-2">{ceo.name}</h3>
                <p className="text-[#B495DD] text-sm leading-relaxed">{ceo.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="story-projects-title" className="px-6 py-16 sm:py-24 border-t border-royal-rule">
        <div className="max-w-7xl mx-auto">
          <h2 id="story-projects-title" className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-5">{story.proofTitle}</h2>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-white/65 mb-10">{story.proofLead}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} to={lp(`/portfolio/${project.id}`)} className="group rounded-[24px] overflow-hidden border border-white/10 hover:border-[#B495DD]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C3E850]">
                <img src={project.image} alt={project.client} loading="lazy" decoding="async" className="w-full aspect-[16/10] object-cover" />
                <div className="p-6">
                  <p className="text-[#C3E850] text-xs font-semibold mb-3">{project.people}</p>
                  <h3 className="font-bold text-xl leading-snug mb-3">{project.client}</h3>
                  <p className="text-sm leading-7 text-white/65 mb-6">{project.desc}</p>
                  <span className="inline-flex items-center gap-3 text-sm text-[#B495DD]">{story.projectLinkLabel}<ArrowRight aria-hidden="true" className="w-4 h-4" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-24 bg-[#C3E850] text-[#100D18]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight max-w-xl">{story.contactTitle}</h2>
          <Link to={lp('/contact')} className="shrink-0 inline-flex items-center gap-4 px-7 py-4 rounded-full bg-[#100D18] text-white text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#100D18] hover:bg-[#2A2040] transition-colors">{story.contactLabel}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
};

export default About;
