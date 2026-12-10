import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import LazyVideo from '../components/LazyVideo';
import { 
  Globe, 
  ShieldCheck, 
  Languages, 
  Star, 
  Mail,
  ArrowRight,
  Award,
  Briefcase,
  Settings,
  Hammer,
  Speaker,
  Monitor,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  X,
  Send,
  MessageCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { useLocalizedPath } from '../hooks/useLocalizedPath';
import SEO from '../components/SEO';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { useLaRoyalContent } from '../content/useLaRoyalContent';
import CruiseRouteMap from '../components/CruiseRouteMap';
import { Check, X as XIcon } from 'lucide-react';

// Каналы быстрой связи — одинаковый набор в герое и нижнем CTA.
// MessageCircle для MAX — так же, как в футере и на странице контактов.
const MESSENGERS = [
  { label: 'Telegram', href: 'https://t.me/kseniamerry', icon: Send },
  { label: 'WhatsApp', href: 'https://wa.me/79261233328', icon: WhatsAppIcon },
  { label: 'MAX', href: 'https://max.ru/u/f9LHodD0cOI6NopEpkHgITsu_AIEFyrbBPaFkURFR2kn3i3inUUuT4dKLgQ', icon: MessageCircle },
];

// Подписи секций главной (программы, круизы, флот, DMC, приватный доступ).
// Русские строки — эталон; английские подставляются на EN-сайте.
const UI_RU = {
  programsEyebrow: 'La Royal Event · Авторские программы',
  programsTitle: 'Десять программ в каталоге — от квеста на пирамидах до ужина внутри кинопремьеры',
  programsLead: 'У каждой программы своя глава одной истории. Ни одна не повторяет другую ни механикой, ни местом, ни финалом.',
  programsAll: 'Весь каталог программ',
  cruisesEyebrow: 'Круизы по Нилу',
  cruisesTitle: 'От Каира до Асуана — по воде, на которой построена вся история',
  cruisesLead: 'Классические 5★ суда, камерные дахабии, длинные круизы через Дендеру и Абидос. Прямые контракты с судовладельцами, корпоративный фрахт.',
  fleetEyebrow: 'Флот · прямые контракты',
  shipAltSuffix: ' — судно на Ниле',
  dahabiyaEyebrow: 'Дахабия под парусом · шесть дней по реке',
  routeLabel: 'Эсна → Асуан',
  routeMeta: '5 ночей · 6 дней · 250 км',
  cruisesMore: 'Подробнее о круизах',
  dmcEyebrow: 'DMC Египет',
  dmcTitle: 'Команда на месте — от аэропорта до последнего трансфера',
  exclusiveEyebrow: 'Эксклюзив',
  privateTitle: 'Приватный доступ к пирамидам Гизы',
  privateLead: 'Плато — только для вашей группы, до или после рабочих часов. Все три камеры Великой пирамиды, включая закрытые для публики. Приватный вход к Сфинксу. До 50 гостей.',
  standardEntry: 'Стандартный вход',
  privateEntry: 'Приватный доступ · La Royal Event',
  dmcMore: 'Подробнее о DMC и приватном доступе',
} as const;

const UI_EN: Record<keyof typeof UI_RU, string> = {
  programsEyebrow: 'La Royal Event · Signature Programs',
  programsTitle: 'Ten programs in the catalog, from a quest on the pyramids to a dinner inside a film premiere',
  programsLead: 'Each program is its own chapter of one story. No two share a mechanic, a setting or an ending.',
  programsAll: 'Full program catalog',
  cruisesEyebrow: 'Nile Cruises',
  cruisesTitle: "From Cairo to Aswan, on the river that all of Egypt's history was built on",
  cruisesLead: 'Classic 5★ ships, intimate dahabiyas, long cruises through Dendera and Abydos. Direct contracts with ship owners and corporate charter.',
  fleetEyebrow: 'Fleet · Direct Contracts',
  shipAltSuffix: ', Nile cruise ship',
  dahabiyaEyebrow: 'Dahabiya Under Sail · Six Days on the River',
  routeLabel: 'Esna → Aswan',
  routeMeta: '5 nights · 6 days · 250 km',
  cruisesMore: 'More about cruises',
  dmcEyebrow: 'DMC Egypt',
  dmcTitle: 'A team on the ground, from the airport to the last transfer',
  exclusiveEyebrow: 'Exclusive',
  privateTitle: 'Private Access to the Pyramids of Giza',
  privateLead: 'The plateau for your group alone, before or after public hours. All three chambers of the Great Pyramid, including the ones closed to the public. Private entry to the Sphinx. Up to 50 guests.',
  standardEntry: 'Standard Entry',
  privateEntry: 'Private Access · La Royal Event',
  dmcMore: 'More about DMC and private access',
};

const UI = { ru: UI_RU, en: UI_EN };

// half — заголовок в половине ширины (колонка lg:grid-cols-2): шрифт меньше, иначе
// «ПРОИЗВОДСТВО» и «ИСКУССТВО» вылезали за колонку.
const SectionHeader = ({ title, subtitle, half = false }: { title: string, subtitle?: string, half?: boolean }) => (
  <div className="mb-16">
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="text-royal-pink font-bold text-xs uppercase tracking-[0.4em] mb-4 block"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`${half ? 'text-2xl sm:text-5xl md:text-6xl lg:text-4xl xl:text-5xl' : 'text-2xl sm:text-4xl md:text-7xl'} font-display font-black uppercase tracking-tighter leading-none break-words`}
    >
      {title}
    </motion.h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 80 }}
      className="h-1 bg-royal-pink mt-8" 
    />
  </div>
);

const videoPreviewSource = (video: { url: string; previewUrl?: string }) => video.previewUrl ?? video.url;

const Home = () => {
  const { t, language } = useLanguage();
  const u = UI[language];
  const { programs, cruises, fleet, dahabiyas, dmc, privateAccess } = useLaRoyalContent();
  const lp = useLocalizedPath();
  const carouselRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef(null);
  const productionRef = useRef(null);
  const philosophyRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0]);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (carouselRef.current?.offsetLeft || 0));
    setScrollLeft(carouselRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (carouselRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const featuredVideo = t.videos.items[0];
  const activeVideoItem = t.videos.items.find((item) => item.id === activeVideo);
  const featuredIsLandscape = featuredVideo.orientation === 'landscape';
  const activeVideoIsLandscape = activeVideoItem?.orientation === 'landscape';

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 400;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-royal-black text-white selection:bg-royal-pink selection:text-white font-manrope overflow-x-hidden">
      <SEO 
        title={language === 'ru' ? 'Корпоративные мероприятия в Египте: MICE и DMC' : 'Corporate Events in Egypt: MICE and DMC'}
        description={language === 'ru'
          ? 'Мероприятия в Египте под ключ: конференции, инсентивы, корпоративы, круизы по Нилу, авторские квесты. Своя команда в Каире и Шарм-эль-Шейхе, с 2004 года.'
          : 'Turnkey events in Egypt: conferences, incentives, corporate retreats, Nile cruises and signature quests. Our own team in Cairo and Sharm El Sheikh since 2004.'}
      />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-36 md:pt-32 md:pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="w-full h-full">
            {/* LCP-элемент главной. Локальный webp вместо Unsplash (лишний домен,
                390+ КБ) и статичная прозрачность вместо JS-фейда: с framer-фейдом
                картинка не могла нарисоваться до полной загрузки React. Плавный
                зум остался — CSS-анимацией (transform не задерживает отрисовку). */}
            <img
              src="/hero-bg-1600.webp"
              srcSet="/hero-bg-800.webp 800w, /hero-bg-1600.webp 1600w"
              sizes="100vw"
              fetchPriority="high"
              alt={language === 'ru' ? 'Организация крупных корпоративных мероприятий и MICE-проектов' : 'Large-scale corporate event and MICE project organization'}
              className="w-full h-full object-cover grayscale opacity-40 hero-zoom"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-royal-black via-royal-black/60 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          {/* Вступительные анимации героя — CSS-классы hero-* (см. index.css):
              framer тут нельзя — SSG отдавал бы статику с opacity:0 до загрузки JS */}
          <div>
            <span
              className="hero-slide hidden md:inline-block px-5 py-2 rounded-full bg-white/5 border border-white/10 text-royal-pink text-[10px] font-bold uppercase tracking-[0.4em] mb-10"
              style={{ animationDelay: '0.6s' }}
            >
              {t.hero.tag}
            </span>
            <h1 className="text-[1.5rem] sm:text-5xl md:text-6xl lg:text-[6rem] font-display font-black leading-[0.85] tracking-tighter mb-10 uppercase">
              <span className="hero-rise block" style={{ animationDelay: '0.2s' }}>
                {t.hero.title}
              </span>
              <span
                className="hero-rise inline-block text-transparent bg-clip-text bg-gradient-to-r from-royal-pink via-purple-400 to-royal-pink bg-[length:200%_auto] animate-gradient-x"
                style={{ animationDelay: '0.4s' }}
              >
                {t.hero.titleAccent}
              </span>
            </h1>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-12 max-w-4xl">
              <p
                className="hero-slide text-xl md:text-2xl text-white/50 font-light leading-relaxed border-l-2 border-royal-pink/30 pl-8"
                style={{ animationDelay: '0.8s' }}
              >
                {t.hero.subtitle}
              </p>
              <div
                className="hero-pop flex flex-col items-start gap-4"
                style={{ animationDelay: '1s' }}
              >
                {/* text-xs на мобильном: «ЗАПРОСИТЬ ПРЕДЛОЖЕНИЕ» в широком Unbounded
                    иначе шире экрана 375px (кнопка резалась справа) */}
                <Link to={lp('/contact')} className="group px-8 md:px-12 py-5 md:py-6 bg-royal-pink text-royal-black font-display font-bold text-xs sm:text-sm md:text-base rounded-full flex items-center gap-3 md:gap-4 shadow-2xl shadow-royal-pink/20 transition-all hover:scale-105 whitespace-nowrap">
                  {t.hero.cta} <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
                {/* B2B-клиенты чаще пишут в мессенджер, чем заполняют форму.
                    MAX — обязательный канал (решение владельца), WhatsApp привязан
                    к +7 926 123-33-28, Telegram — @kseniamerry */}
                <div className="flex flex-wrap items-center gap-3">
                  {MESSENGERS.map((m) => (
                    <a
                      key={m.label}
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 border border-white/20 text-white/90 font-display font-bold text-xs rounded-full flex items-center gap-2 hover:border-royal-pink hover:text-royal-pink transition-colors whitespace-nowrap"
                    >
                      <m.icon className="w-4 h-4" /> {m.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div
              className="hero-rise flex flex-wrap gap-8 md:gap-12 mt-10"
              style={{ animationDelay: '1.2s' }}
            >
              {t.hero.stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-3xl md:text-4xl font-display font-black text-white">{stat.value}</span>
                  <span className="text-xs text-white/40 uppercase tracking-wider mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-40 px-6 bg-royal-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-royal-pink font-bold text-xs uppercase tracking-[0.4em] mb-4 block">
                {t.nav.services}
              </span>
              <h2 className="text-2xl sm:text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none text-left">
                {t.servicesOverview.title} <br /> {t.servicesOverview.titleAccent}
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link to={lp('/services')} className="px-8 py-4 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-royal-black transition-all">
                {t.servicesOverview.cta}
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8">
            {t.servicesOverview.items.map((service, i) => {
              const icons = [Briefcase, Star, Globe, Languages];
              const Icon = icons[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="p-8 xl:p-9 rounded-[40px] bg-white/5 border border-white/10 hover:border-royal-pink/50 transition-all group h-full flex flex-col"
                >
                  <div className="w-16 h-16 rounded-2xl bg-royal-pink/10 flex items-center justify-center mb-8 group-hover:bg-royal-pink group-hover:text-royal-black transition-all duration-500">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg xl:text-base font-display font-bold uppercase mb-4 leading-tight whitespace-pre-line break-words">
                    {service.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mt-auto">
                    {service.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Production Section (USP) */}
      <section ref={productionRef} className="py-40 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <SectionHeader half title={t.production.title} subtitle={t.production.subtitle} />
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-2xl text-white/50 font-light leading-relaxed mb-16"
              >
                {t.production.desc}
              </motion.p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-8">
                {t.production.items.map((item, i) => {
                  const icons = [Hammer, Speaker, Monitor, Settings];
                  const Icon = icons[i];
                  return (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-royal-pink/30 transition-all"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-royal-pink/10 flex items-center justify-center mb-6 group-hover:bg-royal-pink group-hover:text-royal-black transition-all">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl leading-tight break-words font-display font-bold mb-3 uppercase tracking-tight">{item.title}</h3>
                      <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }} 
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }} 
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, type: "spring" }}
              className="relative"
            >
              <div className="aspect-square rounded-[60px] overflow-hidden border border-white/10">
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000" alt={language === 'ru' ? 'Собственное производство декораций и технического оборудования для мероприятий' : 'In-house production of decor and technical equipment for events'} loading="lazy" decoding="async" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title={t.cases.title} subtitle={t.cases.subtitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {t.cases.items.map((item: any, i: number) => (
              <Link key={i} to={lp(`/portfolio/${item.id}`)}>
                <motion.div 
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="group relative h-[500px] rounded-[40px] overflow-hidden border border-white/10"
                >
                  <img src={item.image} alt={item.client} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-black via-royal-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full p-12">
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-royal-pink font-bold text-xs uppercase tracking-widest mb-4 block">{item.people}</span>
                        <h3 className="text-2xl sm:text-4xl font-display font-black uppercase tracking-tighter mb-2">{item.client}</h3>
                        <p className="text-white/60 text-sm max-w-xs">{item.desc}</p>
                      </div>
                      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center group-hover:bg-royal-pink group-hover:text-royal-black transition-all">
                        <ArrowRight className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* ── La Royal Event: Programs ── */}
      <section className="py-32 px-6 border-t border-royal-rule">
        <div className="max-w-7xl mx-auto">
          <p className="text-royal-lime text-[10px] font-bold uppercase tracking-[0.25em] mb-4">{u.programsEyebrow}</p>
          <h2 className="text-2xl min-[400px]:text-3xl sm:text-5xl md:text-6xl break-words font-display font-black uppercase tracking-tighter leading-none mb-6 max-w-4xl">
            {u.programsTitle}
          </h2>
          <p className="max-w-2xl text-royal-sand-2 mb-12">{u.programsLead}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {programs.slice(0, 6).map((pr) => (
              <Link key={pr.slug} to={lp(`/programmy/${pr.slug}`)} className="group p-6 rounded-2xl bg-royal-card border border-royal-rule hover:border-royal-lilac-deep transition-all hover:-translate-y-0.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-lilac mb-2">{pr.eyebrow}</p>
                <h3 className="text-xl font-display font-bold leading-tight mb-1.5">{pr.name}</h3>
                <p className="text-royal-lime font-serif italic text-sm mb-2">{pr.tagline}</p>
                <p className="text-sm text-royal-sand-2">{pr.short}</p>
              </Link>
            ))}
          </div>
          <Link to={lp('/programmy')} className="inline-flex items-center gap-3 mt-10 px-8 py-4 bg-royal-lilac text-royal-night font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-royal-lilac-deep hover:text-white transition-colors">
            {u.programsAll} <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── Nile Cruises ── */}
      <section className="py-32 px-6 border-t border-royal-rule bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <p className="text-royal-lime text-[10px] font-bold uppercase tracking-[0.25em] mb-4">{u.cruisesEyebrow}</p>
          <h2 className="text-2xl min-[400px]:text-3xl sm:text-5xl md:text-6xl break-words font-display font-black uppercase tracking-tighter leading-none mb-6 max-w-4xl">
            {u.cruisesTitle}
          </h2>
          <p className="max-w-2xl text-royal-sand-2 mb-12">{u.cruisesLead}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cruises.slice(0, 4).map((c) => (
              <div key={c.slug} className="p-6 rounded-2xl bg-royal-card border border-royal-rule">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-lime mb-2">{c.route}</p>
                <h3 className="text-xl font-display font-bold mb-2">{c.name}</h3>
                <p className="text-sm text-royal-sand-2 mb-3">{c.text}</p>
                <div className="flex flex-wrap gap-2">{c.chips.map((ch) => <span key={ch} className="text-[11px] px-3 py-1 rounded-full border border-royal-rule text-royal-sand-2">{ch}</span>)}</div>
              </div>
            ))}
          </div>
          {/* Суда, с которыми работаем напрямую */}
          <p className="text-royal-lime text-[10px] font-bold uppercase tracking-[0.25em] mt-16 mb-6">{u.fleetEyebrow}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {fleet.map((ship) => (
              <Link
                key={ship.slug}
                to={`${lp('/cruises')}#${ship.slug}`}
                className="group rounded-2xl bg-royal-card border border-royal-rule overflow-hidden hover:border-royal-lilac-deep transition-colors"
              >
                <div className="relative aspect-[16/10]">
                  <img
                    src={ship.hero}
                    alt={`${ship.name}${u.shipAltSuffix}`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-night via-royal-night/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="text-2xl font-display font-black uppercase tracking-tight text-white drop-shadow">{ship.name}</h3>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-lime mt-1">{ship.capacity}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-lilac mb-2">{ship.kicker}</p>
                  <p className="text-sm text-royal-sand-2 leading-relaxed line-clamp-4">{ship.text}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Маршрут дахабии */}
          <p className="text-royal-lime text-[10px] font-bold uppercase tracking-[0.25em] mt-16 mb-6">{u.dahabiyaEyebrow}</p>
          <CruiseRouteMap
            days={dahabiyas.days}
            routeLabel={u.routeLabel}
            routeMeta={u.routeMeta}
            lang={language}
          />

          <Link to={lp('/cruises')} className="inline-flex items-center gap-2 mt-10 text-[10px] font-bold uppercase tracking-[0.2em] text-royal-lilac hover:text-royal-lime transition-colors">
            {u.cruisesMore} <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* ── DMC + Private Access ── */}
      <section className="py-32 px-6 border-t border-royal-rule">
        <div className="max-w-7xl mx-auto">
          <p className="text-royal-lime text-[10px] font-bold uppercase tracking-[0.25em] mb-4">{u.dmcEyebrow}</p>
          <h2 className="text-2xl min-[400px]:text-3xl sm:text-5xl md:text-6xl break-words font-display font-black uppercase tracking-tighter leading-none mb-6 max-w-4xl">
            {u.dmcTitle}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <p className="lg:col-span-7 text-lg text-royal-sand-2 leading-relaxed">{dmc.intro[0]}</p>
            <ul className="lg:col-span-5 lg:border-l lg:border-royal-rule lg:pl-8">
              {dmc.services.slice(0, 5).map((sv, i) => (
                <li key={i} className="relative py-2 pl-6 border-b border-royal-rule text-sm text-royal-sand-2">
                  <span className="absolute left-0 top-2 text-royal-lilac-deep">→</span>{sv}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-[32px] border border-royal-lilac/25 bg-gradient-to-br from-royal-lilac-deep/12 to-transparent">
            <p className="text-royal-lime text-[10px] font-bold uppercase tracking-[0.25em] mb-3">{u.exclusiveEyebrow}</p>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-black uppercase tracking-tighter mb-3">{u.privateTitle}</h3>
            <p className="text-royal-sand-2 mb-8 max-w-2xl">{u.privateLead}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-royal-night/60 border border-royal-rule">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-dim mb-3">{u.standardEntry}</p>
                {privateAccess.standard.map((r) => (
                  <div key={r.label} className="flex items-center gap-2.5 text-sm py-1">
                    {r.ok ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <XIcon className="w-3.5 h-3.5 text-red-400" />}
                    <span className={r.ok ? '' : 'text-royal-dim'}>{r.label}</span>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-2xl bg-royal-night/60 border border-royal-lilac/30">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-royal-lilac mb-3">{u.privateEntry}</p>
                {privateAccess.private.map((r) => (
                  <div key={r.label} className="flex items-center gap-2.5 text-sm py-1">
                    <Check className="w-3.5 h-3.5 text-emerald-400" /><span>{r.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <Link to={lp('/dmc')} className="inline-flex items-center gap-2 mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-royal-lilac hover:text-royal-lime transition-colors">
              {u.dmcMore} <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Video Carousel Section */}
      <section className="py-40 px-6 bg-white/[0.02] overflow-hidden">
        <div className="max-w-7xl mx-auto mb-20 flex justify-between items-end">
          <SectionHeader title={t.videos.title} subtitle={t.videos.subtitle} />
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-4 mb-16"
          >
            <button
              onClick={() => scrollCarousel('left')}
              aria-label={language === 'ru' ? 'Предыдущие видео' : 'Previous videos'}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-royal-pink hover:text-royal-black transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scrollCarousel('right')}
              aria-label={language === 'ru' ? 'Следующие видео' : 'Next videos'}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-royal-pink hover:text-royal-black transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        </div>
        
        <div className="relative py-20">
          {/* Featured Hero Video */}
          <div className="max-w-7xl mx-auto flex justify-center mb-32 px-6">
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              className={`w-full ${featuredIsLandscape ? 'aspect-video rounded-[28px] sm:rounded-[40px]' : 'aspect-[9/16] rounded-[40px] sm:rounded-[60px]'} overflow-hidden border-2 border-royal-pink bg-royal-black relative group z-20 shadow-[0_0_60px_rgba(255,46,141,0.3)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-pink`}
              style={{
                maxWidth: featuredIsLandscape
                  ? 'min(64rem, calc((100dvh - 8rem) * 16 / 9))'
                  : 'min(450px, calc((100dvh - 8rem) * 9 / 16))',
              }}
              onClick={() => setActiveVideo(featuredVideo.id)}
              aria-label={`${language === 'ru' ? 'Смотреть видео' : 'Play video'}: ${featuredVideo.label}`}
              aria-haspopup="dialog"
            >
              {featuredVideo.url ? (
                <LazyVideo
                  src={videoPreviewSource(featuredVideo)}
                  poster={featuredVideo.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <img
                  src={featuredVideo.poster}
                  alt={featuredVideo.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-royal-black/20 group-hover:bg-transparent transition-colors">
                <span className="w-14 h-14 sm:w-24 sm:h-24 rounded-full bg-royal-pink text-royal-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="absolute bottom-4 left-4 right-4 sm:bottom-12 sm:left-12 sm:right-12">
                <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] text-white/60">
                  {t.videos.videoLabel} {t.videos.featuredLabel}
                </span>
                <span className="block text-white font-display font-bold mt-1 sm:mt-3 text-base sm:text-2xl">{featuredVideo.label}</span>
              </span>
            </motion.button>
          </div>

          {/* Gallery Carousel */}
          <div className="relative">
            <div 
              ref={carouselRef}
              className="flex overflow-x-auto gap-8 px-6 pb-12 scrollbar-hide snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {t.videos.items.slice(1).map((item, index) => (
                <motion.button
                  type="button"
                  key={item.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="flex-shrink-0 w-[240px] sm:w-[280px] aspect-[9/16] rounded-[32px] overflow-hidden border border-white/10 bg-royal-black relative group snap-center cursor-pointer text-left hover:border-royal-pink/50 transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-pink"
                  onClick={() => setActiveVideo(item.id)}
                  aria-label={`${language === 'ru' ? 'Смотреть видео' : 'Play video'}: ${item.label}`}
                  aria-haspopup="dialog"
                >
                  {item.url ? (
                    <LazyVideo
                      src={videoPreviewSource(item)}
                      poster={item.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={item.poster}
                      alt={item.label}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  
                  <span className="absolute inset-0 flex items-center justify-center bg-royal-black/20 group-hover:bg-transparent transition-colors">
                    <span className="w-12 h-12 rounded-full bg-royal-pink/80 text-royal-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>

                  <span className="absolute bottom-6 left-6 right-6">
                    <span className="block text-white font-display font-bold text-sm line-clamp-2">{item.label}</span>
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
          
          {/* Video Modal */}
          <AnimatePresence>
            {activeVideoItem && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-royal-black/95 flex items-center justify-center p-6"
                onClick={() => setActiveVideo(null)}
              >
                <div 
                  className={`relative ${activeVideoIsLandscape ? 'aspect-video' : 'aspect-[9/16]'} bg-black rounded-3xl overflow-hidden shadow-2xl`}
                  style={{
                    width: activeVideoIsLandscape
                      ? 'min(56rem, calc(100vw - 3rem), calc((100dvh - 3rem) * 16 / 9))'
                      : 'min(28rem, calc(100vw - 3rem), calc((100dvh - 3rem) * 9 / 16))',
                  }}
                  role="dialog"
                  aria-label={activeVideoItem.label}
                  onClick={(e) => e.stopPropagation()}
                >
                  {activeVideoItem.url ? (
                    <video 
                      src={activeVideoItem.url}
                      poster={activeVideoItem.poster}
                      controls 
                      autoPlay 
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-white/40 font-display text-xl uppercase tracking-widest">Video Not Available</p>
                    </div>
                  )}
                  <button 
                    type="button"
                    className="absolute top-6 right-6 text-white hover:text-royal-pink transition-colors z-10"
                    onClick={() => setActiveVideo(null)}
                    aria-label={language === 'ru' ? 'Закрыть видео' : 'Close video'}
                  >
                    <X className="w-8 h-8" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Instructions */}
          <div className="max-w-7xl mx-auto mt-24 px-6 text-center">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/20"
            >
              {t.videos.instruction}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-40 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title={t.team.title} subtitle={t.team.subtitle} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-1"
            >
              <p className="text-2xl text-white/50 font-light leading-relaxed mb-12">
                {t.team.desc}
              </p>
            </motion.div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-12">
              {t.team.ceos.map((ceo, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 40 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                  className="group"
                >
                  <div className="aspect-[3/4] rounded-[40px] overflow-hidden mb-8 border border-white/10">
                    <img src={ceo.image} alt={ceo.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-bold uppercase tracking-tight mb-2">{ceo.name}</h3>
                  <p className="text-royal-pink font-bold text-xs uppercase tracking-widest">{ceo.role}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Full Team Photos */}
          <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="relative group aspect-video rounded-[30px] md:rounded-[40px] overflow-hidden border border-white/10 bg-royal-black/50"
            >
              <img
                src="/team-full-1.jpg"
                alt={language === 'ru' ? 'Команда Royal Event Group — MICE-агентство' : 'Royal Event Group team — MICE agency'}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <h3 className="text-xl md:text-2xl font-display font-black uppercase tracking-tighter">{language === 'ru' ? 'Наша команда' : 'Our Team'}</h3>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="relative group aspect-video rounded-[30px] md:rounded-[40px] overflow-hidden border border-white/10 bg-royal-black/50"
            >
              <img
                src="/team-full-2.jpg"
                alt={language === 'ru' ? 'Команда Royal Event Group в работе на мероприятии' : 'Royal Event Group team working at an event'}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <h3 className="text-xl md:text-2xl font-display font-black uppercase tracking-tighter">{language === 'ru' ? 'Наша команда' : 'Our Team'}</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Accessible Event Section */}
      <section className="py-40 px-6 bg-royal-black overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title={t.whyUs.title} subtitle={t.whyUs.subtitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {t.whyUs.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 xl:p-10 rounded-[40px] bg-white/[0.03] border border-white/10 hover:border-royal-pink/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-royal-pink/10 flex items-center justify-center text-royal-pink mb-8 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl leading-tight break-words font-display font-bold uppercase tracking-tight mb-4">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Event Section */}
      <section className="py-40 px-6 bg-royal-black overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">
              {t.accessibleSection.header}
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none mb-8 italic">
              <span className="text-white block">{t.accessibleSection.titleLine1}</span>
              <span className="text-white block">{t.accessibleSection.titleLine2}</span>
              <span className="text-royal-pink block">{t.accessibleSection.titleLine3}</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {t.accessibleSection.cards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`relative p-8 pt-16 rounded-[40px] text-left flex flex-col h-full ${
                  i === 1 ? 'bg-white/5 border border-white/10 text-white' : 'bg-white text-royal-black'
                }`}
              >
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-royal-black rounded-b-2xl" />
                
                {/* Number */}
                <div className="absolute top-6 right-8 text-royal-pink font-display font-black text-xl">
                  {card.number}
                </div>

                <div className="mt-auto">
                  <h3 className="text-lg sm:text-3xl lg:text-lg xl:text-2xl break-words font-display font-black uppercase tracking-tighter mb-2">
                    {card.title.split(' ')[0]}
                  </h3>
                  <h3 className="text-xl sm:text-4xl lg:text-xl xl:text-3xl break-words font-display font-black uppercase tracking-tighter mb-6">
                    {card.title.split(' ')[1]}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-8 ${i === 1 ? 'text-white/60' : 'text-royal-black/60'}`}>
                    {card.desc.split('. ').map((part, index, array) => (
                      <React.Fragment key={index}>
                        {part.includes('глаза и уши') || part.includes('eyes and ears') || part.includes('работаете напрямую') || part.includes('work directly') ? (
                          <span className={i === 1 ? 'text-white font-bold' : 'text-royal-black font-bold'}>{part}</span>
                        ) : part}
                        {index < array.length - 1 ? '. ' : ''}
                      </React.Fragment>
                    ))}
                  </p>
                  
                  {card.partners && (
                    <div className={`flex items-start gap-3 pt-6 border-t ${i === 1 ? 'border-white/10' : 'border-royal-black/10'}`}>
                      <div className="w-5 h-5 rounded-full border border-royal-pink flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-royal-pink" />
                      </div>
                      <p className={`text-[10px] uppercase tracking-widest font-bold ${i === 1 ? 'text-white/40' : 'text-royal-black/50'}`}>
                        {card.partners}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl font-display font-black uppercase tracking-tighter text-white/40"
          >
            {t.accessibleSection.footer.split('. ')[0]}. <span className="text-white">{t.accessibleSection.footer.split('. ')[1]}</span>
          </motion.p>
        </div>
      </section>

      {/* Locations Map Section */}
      <section className="py-40 px-6 bg-royal-black overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title={t.locations.title} subtitle={t.locations.subtitle} />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square md:aspect-[21/9] w-full bg-white/[0.02] rounded-[30px] md:rounded-[60px] border border-white/10 overflow-hidden"
          >
            {/* Stylized Map Background (Simple SVG pattern or abstract lines) */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" viewBox="0 0 1000 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 200C200 200 300 100 500 100C700 100 800 300 1000 300" stroke="white" strokeWidth="0.5" strokeDasharray="5 5" />
                {/* у второй кривой не хватало конечной точки — битый d сыпал ошибки в консоль */}
                <path d="M0 100C200 100 400 300 600 300C800 300 900 200 1000 100" stroke="white" strokeWidth="0.5" strokeDasharray="5 5" />
              </svg>
            </div>

            {/* Location Markers */}
            <div className="absolute inset-0">
              {/* Moscow & Russia */}
              <div className="absolute top-[20%] left-[55%] group">
                <div className="map-dot w-4 h-4 bg-royal-pink rounded-full shadow-[0_0_20px_rgba(198,164,245,0.8)]" />
                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-royal-pink text-royal-black px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                  {t.locations.items[2].name}
                </div>
              </div>
              <div className="absolute top-[15%] left-[65%] w-32 h-32 bg-royal-pink/5 rounded-full border border-royal-pink/20 animate-pulse flex items-center justify-center">
                <span className="text-[8px] uppercase tracking-widest text-royal-pink/40 font-bold">{t.locations.items[3].name}</span>
              </div>

              {/* Egypt: Cairo & Sharm */}
              <div className="absolute top-[45%] left-[48%] group">
                <div className="map-dot w-4 h-4 bg-royal-pink rounded-full shadow-[0_0_20px_rgba(198,164,245,0.8)]" style={{ animationDelay: '0.5s' }} />
                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-royal-pink text-royal-black px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                  {t.locations.items[0].name}
                </div>
              </div>
              <div className="absolute top-[52%] left-[50%] group">
                <div className="map-dot w-4 h-4 bg-royal-pink rounded-full shadow-[0_0_20px_rgba(198,164,245,0.8)]" style={{ animationDelay: '1s' }} />
                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-royal-pink text-royal-black px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                  {t.locations.items[1].name}
                </div>
              </div>
            </div>

            {/* Location List Overlay */}
            <div className="absolute bottom-6 right-6 left-6 md:left-auto md:bottom-12 md:right-12">
              <div className="grid grid-cols-2 md:grid-cols-2 gap-2 md:gap-4">
                {t.locations.items.map((loc, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 md:gap-3 bg-royal-black/60 backdrop-blur-md border border-white/10 p-2 md:p-4 rounded-xl md:rounded-2xl"
                  >
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-royal-pink rounded-full shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-white truncate">{loc.name}</div>
                      <div className="text-[6px] md:text-[8px] uppercase tracking-widest text-white/40 truncate">{loc.country}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-40 px-6 bg-royal-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title={t.partners.title} subtitle={t.partners.subtitle} />
          
          {/* flex вместо grid: неполный последний ряд центрируется, а не прижимается к левому краю */}
          <div className="flex flex-wrap justify-center gap-8">
            {[
              // url — официальный сайт: логотип кликабелен и открывается в новой вкладке
              { name: 'Carlsberg', logo: '/partners/carlsberg.png', url: 'https://www.carlsberggroup.com/' },
              { name: 'NL International', logo: '/partners/nl-international.png', url: 'https://nlstar.com/' },
              { name: 'Ewa Product', logo: '/partners/ewa-product.png', url: 'https://ewaproduct.com/' },
              { name: 'AFA', logo: '/partners/afa.png' },
              { name: 'Samsung', logo: '/partners/samsung.png', url: 'https://www.samsung.com/' },
              { name: 'Space', logo: '/partners/space.png', url: 'https://www.spacesharm.com/' },
              { name: 'Four Seasons', logo: '/partners/four-seasons.png', url: 'https://www.fourseasons.com/' },
              { name: 'Rixos', logo: '/partners/rixos.png', url: 'https://www.rixos.com/' },
              { name: 'Myway', logo: '/partners/myway.png' },
              { name: 'Adidas', logo: '/partners/adidas.png', url: 'https://www.adidas.com/' },
              { name: 'Puma', logo: '/partners/puma.png', url: 'https://www.puma.com/' },
              { name: 'Lonsdale', logo: '/partners/lionsdale.png', url: 'https://www.lonsdale.com/' },
              // Знак Альфа-Банка: русский вордмарк на RU-страницах, английский — на EN
              { name: 'Alfa-Bank', logo: language === 'ru' ? '/partners/alfa-bank.png' : '/partners/alfa-bank-en.png', url: 'https://alfabank.ru/' },
              { name: 'HS Sports Travel', logo: '/partners/hs-sports-travel.png', url: 'https://hssports.travel/' },
              { name: 'XP', logo: '/partners/xp.png', url: 'https://www.xpinc.com/' },
            ].map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className={`w-[calc((100%-2rem)/2)] md:w-[calc((100%-6rem)/4)] lg:w-[calc((100%-10rem)/6)] aspect-video rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group hover:border-royal-pink/50 transition-all ${['Four Seasons', 'Samsung', 'Carlsberg', 'Ewa Product'].includes(partner.name) ? 'p-0' : 'p-4'}`}
              >
                {(() => {
                  const img = (
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      loading="lazy"
                      decoding="async"
                      className={`max-h-full max-w-full object-contain opacity-60 group-hover:opacity-100 transition-all duration-300 mix-blend-lighten grayscale brightness-200 group-hover:grayscale-0 group-hover:brightness-100 ${partner.name === 'Samsung' ? 'scale-150' : ['Four Seasons', 'Carlsberg', 'Ewa Product'].includes(partner.name) ? 'scale-110' : ''}`}
                    />
                  );
                  if (!partner.url) return img;
                  const label = `${partner.name} — ${language === 'ru' ? 'официальный сайт, откроется в новой вкладке' : 'official website, opens in a new tab'}`;
                  return (
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noopener"
                      aria-label={label}
                      title={label}
                      className="w-full h-full flex items-center justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-pink"
                    >
                      {img}
                    </a>
                  );
                })()}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-40 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <SectionHeader title={t.blogPage.title} subtitle={t.blogPage.subtitle} />
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to={lp('/blog')}
                className="inline-flex items-center gap-4 text-royal-pink text-[10px] font-bold uppercase tracking-[0.3em] group"
              >
                {t.blogPage.readMore}
                <div className="w-12 h-[1px] bg-royal-pink/30 group-hover:w-20 transition-all duration-500" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.blogPage.articles
              .filter((article: any) => article.id !== 'shakira-piramidy-gizy-bilety')
              .slice(0, 3)
              .map((article: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <Link to={lp(`/blog/${article.slug}`)} className="block">
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-8">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-royal-black/20 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-white/40">
                      <span className="text-[8px] font-bold uppercase tracking-widest px-2 py-1 border border-white/10 rounded-full">
                        {article.category}
                      </span>
                      <span className="text-[8px] font-bold uppercase tracking-widest">{article.date}</span>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white group-hover:text-royal-pink transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section ref={philosophyRef} className="py-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeader half title={t.philosophy.title} subtitle={t.philosophy.subtitle} />
            <div className="space-y-12">
              {t.philosophy.items.map((item, i) => {
                const icons = [ShieldCheck, Star, Languages];
                const Icon = icons[i];
                return (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    className="flex flex-col sm:flex-row gap-6 sm:gap-8 group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl bg-royal-pink/5 border border-royal-pink/10 flex items-center justify-center group-hover:bg-royal-pink group-hover:text-royal-black transition-all duration-500">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-2xl font-display font-bold mb-3 uppercase tracking-tight hyphens-none">{item.title}</h3>
                      <p className="text-white/40 leading-relaxed max-w-md text-sm sm:text-base">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 50 }} 
            whileInView={{ opacity: 1, scale: 1, x: 0 }} 
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[60px] overflow-hidden border border-white/10 shadow-2xl shadow-royal-pink/10">
              <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1000" alt={language === 'ru' ? 'Корпоративное мероприятие от Royal Event Group' : 'Corporate event by Royal Event Group'} loading="lazy" decoding="async" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
        </div>
      </section>
      {/* Call to Action Section */}
      <section className="py-40 px-6 bg-royal-pink text-royal-black">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none mb-8"
          >
            {t.ctaSection.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-bold uppercase tracking-widest mb-12 opacity-80"
          >
            {t.ctaSection.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex flex-col items-center gap-5">
              <Link
                to={lp('/contact')}
                className="inline-flex items-center gap-4 px-16 py-8 bg-royal-black text-white font-display font-bold rounded-full text-xl hover:scale-105 transition-transform"
              >
                {t.ctaSection.button} <ArrowRight className="w-6 h-6" />
              </Link>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {MESSENGERS.map((m) => (
                  <a
                    key={m.label}
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-royal-black/30 text-royal-black font-display font-bold text-sm rounded-full hover:bg-royal-black hover:text-white transition-colors"
                  >
                    <m.icon className="w-4 h-4" /> {m.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
