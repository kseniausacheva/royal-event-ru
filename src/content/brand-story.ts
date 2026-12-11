export type BrandLocale = 'ru' | 'en';

interface BrandProfile {
  id: string;
  name: string;
  label: string;
  description: string;
  href: string;
  external: boolean;
  accent: string;
  logo: string;
  logoAlt: string;
}

interface BrandStory {
  eyebrow: string;
  title: string;
  intro: string;
  manifesto: string;
  founderName: string;
  founderRole: string;
  partnerPortraitCaption: string;
  partnershipPortraitCaption: string;
  chapters: Array<{ title: string; paragraphs: string[] }>;
  timelineTitle: string;
  timeline: Array<{ year: string; title: string; description: string }>;
  todayTitle: string;
  todayDescription: string;
  tidsTitle: string;
  tidsParagraphs: string[];
  teamTitle: string;
  teamLead: string;
  teamStageCaption: string;
  archiveTitle: string;
  archiveLead: string;
  archive: Array<{ image: string; caption: string; position: string }>;
  proofTitle: string;
  proofLead: string;
  projectLinkLabel: string;
  contactTitle: string;
  contactLabel: string;
  family: {
    eyebrow: string;
    title: string;
    lead: string;
    storyLinkLabel: string;
    brandLinkLabel: string;
    externalLabel: string;
    currentLabel: string;
  };
  brands: BrandProfile[];
}

// Company history supplied by Ksenia Usacheva, December 2026.
// 2012 marks the beginning of her work. The year the name appeared is uncertain.
// Ekaterina joined in 2015. No incorporation date or market ranking is inferred.
export const brandStory: Record<BrandLocale, BrandStory> = {
  ru: {
    eyebrow: 'La Royal Event · Наша история',
    title: 'От первых идей — к международным событиям',
    intro: 'История La Royal Event началась в 2012 году с фотографии и церемоний у Красного моря. Сегодня мы объединяем путешествия, свадьбы, корпоративные события и продакшн — создаём проекты в Египте для людей и компаний со всего мира.',
    manifesto: 'Сила команды. Свобода идей. Масштаб возможностей.',
    founderName: 'Ксения Усачёва',
    founderRole: 'Основатель La Royal Event',
    partnerPortraitCaption: 'Екатерина Гайдук — партнёр La Royal Event с 2015 года.',
    partnershipPortraitCaption: 'Ксения Усачёва и Екатерина Гайдук — партнёрство, начавшееся в 2015 году.',
    teamStageCaption: 'Постановочный командный портрет La Royal Event',
    chapters: [
      {
        title: 'Камера, море и первые истории',
        paragraphs: [
          'В 2012 году Ксения Усачёва объединила опыт в маркетинге и туризме с фотографией, видео и организацией церемоний у моря. Первые проекты строились на личном участии в каждой детали: от знакомства с парой до съёмки и подготовки пространства.',
          'У каждого события был свой смысл: для одной пары — свадьба вдали от дома, для другой — камерный праздник у Красного моря. Эти первые проекты научили видеть за программой и оформлением людей, ради которых всё происходит.',
        ],
      },
      {
        title: 'За одной свадьбой — целое путешествие',
        paragraphs: [
          'К 2014–2015 годам было проведено уже более ста свадебных мероприятий. Затем появились свадьбы на сто и более гостей: с другой логистикой, техническими задачами и масштабом подготовки.',
          'Параллельно росло туристическое направление. Его первыми клиентами стали пары и гости наших свадеб: после церемонии хотелось продолжить знакомство с Египтом. Так рядом со свадебными историями появились эксклюзивные путешествия.',
        ],
      },
      {
        title: 'Следующая глава — уже вместе',
        paragraphs: [
          'В 2015 году к бренду присоединилась Екатерина Гайдук. С этого момента Ксения и Екатерина начали развивать бизнес вместе. Появилась возможность расширить техническую базу: приобретать оборудование, увеличивать коллекцию декораций и брать на себя более сложные проекты.',
          'Примерно в это же время появились заказы на корпоративные мероприятия. Опыт больших свадеб, работа с площадками и собственное оснащение стали основой для нового направления — конференций, деловых поездок и событий для компаний.',
        ],
      },
      {
        title: 'Египет, в который приезжает весь мир',
        paragraphs: [
          'Шарм-эль-Шейх с самого начала знакомил нас с людьми из разных стран. Среди клиентов были и остаются гости и компании из России, Великобритании, других стран Европы, Бразилии и Нигерии. Для нас международная работа выросла из ежедневной практики — учитывать разные традиции, ожидания и способы общения.',
          'В 2021 году компания стала официальным партнёром отеля Four Seasons в Шарм-эль-Шейхе. Это стало важной вехой в развитии La Royal Event и работы с требовательными частными и корпоративными клиентами.',
        ],
      },
    ],
    timelineTitle: 'Как росла наша история',
    timeline: [
      { year: '2012', title: 'Идея обретает форму', description: 'Фотография, видео и церемонии у моря становятся началом творческого пути Ксении Усачёвой и будущей La Royal Event.' },
      { year: '2014–2015', title: 'Первые сто свадеб', description: 'Более ста проведённых свадебных мероприятий и развитие эксклюзивных путешествий для наших клиентов.' },
      { year: '2015', title: 'Партнёрство и новый масштаб', description: 'Присоединяется Екатерина Гайдук. Вместе расширяем техническую базу; примерно в это время начинаются корпоративные проекты.' },
      { year: '2021', title: 'Four Seasons', description: 'Компания становится официальным партнёром отеля Four Seasons в Шарм-эль-Шейхе.' },
      { year: '2026', title: 'Новая международная глава', description: 'Четыре направления La Royal Event и одобрение в программе IATA TIDS. Наш цифровой код — 96258890.' },
    ],
    todayTitle: 'Сегодня за каждым событием — команда',
    todayDescription: 'La Royal Event — компания полного цикла с двумя офисами в Египте: в Шарм-эль-Шейхе и Каире. Мы соединяем знание страны, организацию, техническое оснащение и творчество. Частная церемония, корпоративная поездка или конференция требуют разного подхода, но у каждого проекта есть люди, детали и ответственность за результат.',
    tidsTitle: '2026 · Международный отраслевой код IATA TIDS',
    tidsParagraphs: [
      'В 2026 году наша заявка на участие в программе IATA TIDS была одобрена. La Royal Event получила цифровой код 96258890 — единый отраслевой идентификатор для взаимодействия с поставщиками туристических услуг.',
      'Для компании это важная веха профессионального развития. Код помогает международным партнёрам идентифицировать нас при работе с отелями, круизными компаниями и другими поставщиками, делая сотрудничество более прозрачным и понятным.',
      'Участие в TIDS дополняет нашу профессиональную основу: опыт команды, техническую базу и реализованные проекты. Именно на этой основе мы выстраиваем свой стандарт качества — от первого запроса до завершения программы.',
    ],
    teamTitle: 'Люди, которые развивают La Royal Event',
    teamLead: 'С 2015 года Ксения Усачёва и Екатерина Гайдук развивают компанию вместе. Сегодня рядом с ними — команда, которая соединяет идеи, организацию и технические возможности в единый проект.',
    archiveTitle: 'Люди и моменты нашей истории',
    archiveLead: 'Настоящие фотографии из архива компании: прежний логотип, знакомые лица и работа на площадках. За каждой главой — люди, которые её создавали.',
    archive: [
      { image: '/about/royal-event-team-archive.webp', caption: 'Команда Royal Event и прежний логотип компании.', position: 'center' },
      { image: '/about/royal-event-team-evening.webp', caption: 'Команда на вечернем мероприятии.', position: 'center 70%' },
      { image: '/about/royal-event-team-seaside.webp', caption: 'На площадке у Красного моря.', position: 'center 70%' },
    ],
    proofTitle: 'История продолжается в наших проектах',
    proofLead: 'Конференции, корпоративные поездки и события для международных компаний — посмотрите, как наша команда работает сегодня.',
    projectLinkLabel: 'Посмотреть кейс',
    contactTitle: 'Какую историю создадим для вас?',
    contactLabel: 'Обсудить проект',
    family: {
      eyebrow: 'La Royal Event · Наши направления',
      title: 'Четыре направления. Одна история',
      lead: 'Эксклюзивные путешествия, свадьбы, деловые события и продакшн — четыре направления La Royal Event соединяют опыт, творчество и возможности команды в Египте. От личной истории пары до конференции для международной компании — мы создаём впечатления с продуманной организацией и вниманием к деталям.',
      storyLinkLabel: 'Прочитать нашу историю',
      brandLinkLabel: 'Узнать больше',
      externalLabel: 'Сайт направления',
      currentLabel: 'На этом сайте',
    },
    brands: [
      { id: 'tours', name: 'Royal Event Tours', label: 'Путешествия', description: 'Эксклюзивные туры и круизы по Нилу для частных гостей и корпоративных групп. Лицензированное туристическое направление в Египте.', href: '/cruises', external: false, accent: '#C3E850', logo: '/brands/royal-event-tours-circle.svg', logoAlt: 'Royal Event Tours — логотип' },
      { id: 'wedding', name: 'Royal Event Wedding Planner', label: 'Свадьбы', description: 'От камерной церемонии у моря до большого свадебного события: организация, оформление и внимание к личной истории пары.', href: 'https://www.wedding-in-sharm.com/', external: true, accent: '#E3A8EA', logo: '/brands/royal-event-wedding-normalized.svg', logoAlt: 'Royal Event Wedding Planner — фирменный логотип' },
      { id: 'mice', name: 'Royal Event for MICE', label: 'Мероприятия и конференции', description: 'Конференции, корпоративные поездки и события в Египте: программа, логистика, оформление и техническое оснащение.', href: '/services', external: false, accent: '#B495DD', logo: '/brands/royal-event-mice-circle.svg', logoAlt: 'Royal Event MICE — фирменный знак' },
      { id: 'production', name: 'Royal Event Production', label: 'Фото, видео и студии', description: 'Фото- и видеопродакшн, студийная съёмка и подкасты. Студийное направление представлено Podcast 360 Studios в Шарм-эль-Шейхе.', href: 'https://podcast360studios.com/', external: true, accent: '#C3E850', logo: '/brands/podcast360-normalized.svg', logoAlt: 'Podcast 360 Studios — студийное направление Royal Event Production' },
    ],
  },
  en: {
    eyebrow: 'La Royal Event · Our story',
    title: 'From a creative vision to international events',
    intro: 'The La Royal Event story began in 2012 with photography and ceremonies by the Red Sea. Today, we bring together travel, weddings, corporate events and production, creating projects in Egypt for people and companies from around the world.',
    manifesto: 'Creative vision. A strong team. International reach.',
    founderName: 'Ksenia Usacheva',
    founderRole: 'Founder of La Royal Event',
    partnerPortraitCaption: 'Ekaterina Gaiduk — La Royal Event partner since 2015.',
    partnershipPortraitCaption: 'Ksenia Usacheva and Ekaterina Gaiduk — a partnership that began in 2015.',
    teamStageCaption: 'Staged La Royal Event team portrait',
    chapters: [
      {
        title: 'A camera, the sea and the first stories',
        paragraphs: [
          'In 2012, Ksenia Usacheva brought her background in marketing and tourism to photography, video and seaside ceremonies. Her hands-on approach connected every detail, from getting to know each couple to the photography and preparation of the venue.',
          'Each event meant something different: a wedding far from home, or an intimate celebration by the Red Sea. Those first projects taught us to see the people behind every programme and every design decision.',
        ],
      },
      {
        title: 'A wedding became a whole journey',
        paragraphs: [
          'By 2014–2015, more than one hundred wedding events had been delivered. Weddings for one hundred guests or more followed, bringing new logistics, technical needs and a different scale of preparation.',
          'Travel developed alongside the weddings. Our first travel clients were couples and wedding guests who wanted to discover more of Egypt after the ceremony. Bespoke journeys became a natural next chapter.',
        ],
      },
      {
        title: 'The next chapter, together',
        paragraphs: [
          'Ekaterina Gaiduk joined the business in 2015. Together, she and Ksenia invested in equipment, expanded their collection of decor and took on more complex projects.',
          'Corporate commissions began around the same time. Experience with large weddings, venue coordination and our own equipment provided the foundation for conferences, incentive trips and company events.',
        ],
      },
      {
        title: 'Egypt welcomes the world',
        paragraphs: [
          'From the beginning, Sharm El Sheikh connected us with people from different countries. Our clients have included guests and companies from Russia, the United Kingdom, other European countries, Brazil and Nigeria. International work grew out of everyday practice: understanding different traditions, expectations and ways of communicating.',
          'In 2021, the company became an official partner of the Four Seasons hotel in Sharm El Sheikh. It was an important milestone in the development of La Royal Event and our work with discerning private and corporate clients.',
        ],
      },
    ],
    timelineTitle: 'How our story unfolded',
    timeline: [
      { year: '2012', title: 'A vision takes shape', description: 'Photography, video and seaside ceremonies begin Ksenia Usacheva’s creative journey and the story of La Royal Event.' },
      { year: '2014–2015', title: 'The first hundred weddings', description: 'More than a hundred wedding events delivered, with bespoke travel developing alongside them.' },
      { year: '2015', title: 'A partnership and a new scale', description: 'Ekaterina Gaiduk joins. Together, we expand our production capabilities; corporate projects begin around this time.' },
      { year: '2021', title: 'Four Seasons', description: 'The company becomes an official partner of the Four Seasons hotel in Sharm El Sheikh.' },
      { year: '2026', title: 'A new international chapter', description: 'Four specialist brands and approval under the IATA TIDS programme. Our Numeric Code is 96258890.' },
    ],
    todayTitle: 'Today, a team stands behind every event',
    todayDescription: 'La Royal Event is a full-service company with two offices in Egypt, in Sharm El Sheikh and Cairo. We bring together destination knowledge, organisation, technical production and creativity. An intimate ceremony, a corporate trip and a conference each need a different approach, with people, details and responsibility at the heart of every project.',
    tidsTitle: '2026 · Our IATA TIDS industry code',
    tidsParagraphs: [
      'In 2026, our application to join the IATA TIDS programme was approved. La Royal Event received Numeric Code 96258890, a single industry identifier for working with travel service suppliers.',
      'For the company, this is an important professional milestone. The code helps international partners identify us when working with hotels, cruise companies and other suppliers, making cooperation clearer and more transparent.',
      'Participation in TIDS adds to our professional foundation: our team’s experience, production capabilities and delivered projects. This is the foundation of our own quality standard, from the first enquiry to the completion of each programme.',
    ],
    teamTitle: 'The people behind La Royal Event',
    teamLead: 'Ksenia Usacheva and Ekaterina Gaiduk have developed the company together since 2015. Today, their team brings creative ideas, organisation and production capabilities together in each project.',
    archiveTitle: 'People and moments from our story',
    archiveLead: 'Real photographs from the company archive: an earlier logo, familiar faces and work on location. Behind every chapter are the people who made it happen.',
    archive: [
      { image: '/about/royal-event-team-archive.webp', caption: 'The Royal Event team with an earlier company logo.', position: 'center' },
      { image: '/about/royal-event-team-evening.webp', caption: 'The team at an evening event.', position: 'center 70%' },
      { image: '/about/royal-event-team-seaside.webp', caption: 'On location by the Red Sea.', position: 'center 70%' },
    ],
    proofTitle: 'Our story continues in our projects',
    proofLead: 'Conferences, corporate trips and events for international companies: see how our team works today.',
    projectLinkLabel: 'View the case study',
    contactTitle: 'What story will we create for you?',
    contactLabel: 'Discuss your project',
    family: {
      eyebrow: 'La Royal Event · Our brands',
      title: 'Four brands. One story',
      lead: 'Bespoke travel, weddings, corporate events and production: four La Royal Event brands bring together our team’s experience, creativity and capabilities in Egypt. From a couple’s personal story to a conference for an international company, we create experiences with thoughtful organisation and attention to detail.',
      storyLinkLabel: 'Read our story',
      brandLinkLabel: 'Explore',
      externalLabel: 'Brand website',
      currentLabel: 'On this website',
    },
    brands: [
      { id: 'tours', name: 'Royal Event Tours', label: 'Travel', description: 'Bespoke journeys and Nile cruises for private guests and corporate groups. A licensed travel operation in Egypt.', href: '/cruises', external: false, accent: '#C3E850', logo: '/brands/royal-event-tours-circle.svg', logoAlt: 'Royal Event Tours logo' },
      { id: 'wedding', name: 'Royal Event Wedding Planner', label: 'Weddings', description: 'From an intimate seaside ceremony to a large wedding celebration: planning, design and attention to each couple’s story.', href: 'https://www.wedding-in-sharm.com/', external: true, accent: '#E3A8EA', logo: '/brands/royal-event-wedding-normalized.svg', logoAlt: 'Royal Event Wedding Planner logo' },
      { id: 'mice', name: 'Royal Event for MICE', label: 'Events and conferences', description: 'Conferences, corporate trips and events in Egypt, bringing together programmes, logistics, design and technical production.', href: '/services', external: false, accent: '#B495DD', logo: '/brands/royal-event-mice-circle.svg', logoAlt: 'Royal Event MICE brand mark' },
      { id: 'production', name: 'Royal Event Production', label: 'Photo, video and studios', description: 'Photography and video production, including studio shoots and podcasts at Podcast 360 Studios in Sharm El Sheikh.', href: 'https://podcast360studios.com/', external: true, accent: '#C3E850', logo: '/brands/podcast360-normalized.svg', logoAlt: 'Podcast 360 Studios, the studio brand of Royal Event Production' },
    ],
  },
};
