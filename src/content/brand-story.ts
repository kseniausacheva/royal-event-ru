export type BrandLocale = 'ru' | 'en';

interface BrandProfile {
  id: string;
  name: string;
  label: string;
  description: string;
  href: string;
  external: boolean;
  accent: string;
}

interface BrandStory {
  eyebrow: string;
  title: string;
  intro: string;
  founderQuote: string;
  founderName: string;
  founderRole: string;
  chapters: Array<{ title: string; paragraphs: string[] }>;
  timelineTitle: string;
  timeline: Array<{ year: string; title: string; description: string }>;
  todayTitle: string;
  todayDescription: string;
  teamTitle: string;
  teamLead: string;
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
    title: 'Всё началось с одного человека',
    intro: 'Ксения Усачёва, камера и первые церемонии у моря в Шарм-эль-Шейхе. Из этого личного дела выросла La Royal Event — компания, которая сегодня объединяет путешествия, свадьбы, корпоративные события и продакшн.',
    founderQuote: 'Я начинала одна.',
    founderName: 'Ксения Усачёва',
    founderRole: 'Основатель La Royal Event',
    chapters: [
      {
        title: 'Камера, море и первые истории',
        paragraphs: [
          'В 2012 году Ксения начала заниматься фотографией, видео и небольшими свадебными церемониями у моря. За плечами уже был опыт в маркетинге и туризме, а новое дело начиналось с личного увлечения. Первые съёмки, встречи с парами, подготовка церемоний — всё она делала сама.',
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
      { year: '2012', title: 'Первые шаги', description: 'Ксения начинает одна: фотография, видео и камерные церемонии у моря.' },
      { year: '2014–2015', title: 'Первые сто свадеб', description: 'Более ста проведённых свадебных мероприятий и развитие эксклюзивных путешествий для наших клиентов.' },
      { year: '2015', title: 'Партнёрство и новый масштаб', description: 'Присоединяется Екатерина Гайдук. Вместе расширяем техническую базу; примерно в это время начинаются корпоративные проекты.' },
      { year: '2021', title: 'Four Seasons', description: 'Компания становится официальным партнёром отеля Four Seasons в Шарм-эль-Шейхе.' },
      { year: '2026', title: 'Четыре направления', description: 'La Royal Event объединяет Tours, Wedding Planner, MICE и Production.' },
    ],
    todayTitle: 'Сегодня за каждым событием — команда',
    todayDescription: 'La Royal Event — компания полного цикла в Шарм-эль-Шейхе и местный партнёр по организации событий и путешествий в Египте. Мы соединяем знание страны, организацию, техническое оснащение и творчество. Частная церемония, корпоративная поездка или конференция требуют разного подхода, но у каждого проекта есть люди, детали и ответственность за результат.',
    teamTitle: 'Люди, которые развивают La Royal Event',
    teamLead: 'Ксения начинала одна. С 2015 года Ксения и Екатерина развивают бизнес вместе, а рядом с ними работает команда, которая воплощает проекты на месте.',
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
      lead: 'Ксения Усачёва начинала одна — с фотографии и церемоний у моря. Сегодня La Royal Event объединяет четыре направления, выросшие из опыта работы с частными гостями и компаниями в Египте.',
      storyLinkLabel: 'Прочитать нашу историю',
      brandLinkLabel: 'Узнать больше',
      externalLabel: 'Сайт направления',
      currentLabel: 'На этом сайте',
    },
    brands: [
      { id: 'tours', name: 'Royal Event Tours', label: 'Путешествия', description: 'Эксклюзивные туры и круизы по Нилу для частных гостей и корпоративных групп. Лицензированное туристическое направление в Египте.', href: '/cruises', external: false, accent: '#C3E850' },
      { id: 'wedding', name: 'Royal Event Wedding Planner', label: 'Свадьбы', description: 'От камерной церемонии у моря до большого свадебного события: организация, оформление и внимание к личной истории пары.', href: 'https://wedding-in-sharm.com/', external: true, accent: '#E3A8EA' },
      { id: 'mice', name: 'Royal Event for MICE', label: 'Мероприятия и конференции', description: 'Конференции, корпоративные поездки и события в Египте: программа, логистика, оформление и техническое оснащение.', href: '/services', external: false, accent: '#B495DD' },
      { id: 'production', name: 'Royal Event Production', label: 'Фото, видео и студии', description: 'Фото- и видеопродакшн, студийная съёмка и подкасты. Студийное направление представлено Podcast 360 Studios в Шарм-эль-Шейхе.', href: 'https://podcast360studios.com/', external: true, accent: '#C3E850' },
    ],
  },
  en: {
    eyebrow: 'La Royal Event · Our story',
    title: 'It started with one person',
    intro: 'Ksenia Usacheva, a camera and the first seaside ceremonies in Sharm El Sheikh. That personal venture grew into La Royal Event, bringing together travel, weddings, corporate events and production.',
    founderQuote: 'I started on my own.',
    founderName: 'Ksenia Usacheva',
    founderRole: 'Founder of La Royal Event',
    chapters: [
      {
        title: 'A camera, the sea and the first stories',
        paragraphs: [
          'In 2012, Ksenia began working in photography, video and small seaside wedding ceremonies. She already had a background in marketing and tourism, while this new venture began as a personal passion. The first shoots, meetings with couples and ceremony preparations were all her own work.',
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
      { year: '2012', title: 'The first steps', description: 'Ksenia starts on her own with photography, video and intimate seaside ceremonies.' },
      { year: '2014–2015', title: 'The first hundred weddings', description: 'More than a hundred wedding events delivered, with bespoke travel developing alongside them.' },
      { year: '2015', title: 'A partnership and a new scale', description: 'Ekaterina Gaiduk joins. Together, we expand our production capabilities; corporate projects begin around this time.' },
      { year: '2021', title: 'Four Seasons', description: 'The company becomes an official partner of the Four Seasons hotel in Sharm El Sheikh.' },
      { year: '2026', title: 'Four specialist brands', description: 'La Royal Event brings together Tours, Wedding Planner, MICE and Production.' },
    ],
    todayTitle: 'Today, a team stands behind every event',
    todayDescription: 'La Royal Event is a full-service company in Sharm El Sheikh and a local partner for events and travel in Egypt. We bring together destination knowledge, organisation, technical production and creativity. An intimate ceremony, a corporate trip and a conference each need a different approach, with people, details and responsibility at the heart of every project.',
    teamTitle: 'The people behind La Royal Event',
    teamLead: 'Ksenia started on her own. Since 2015, Ksenia and Ekaterina have developed the business together, alongside the team that brings each project to life on the ground.',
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
      lead: 'Ksenia Usacheva started on her own, with photography and seaside ceremonies. Today, La Royal Event brings together four specialist brands, built on years of working with private and corporate clients in Egypt.',
      storyLinkLabel: 'Read our story',
      brandLinkLabel: 'Explore',
      externalLabel: 'Brand website',
      currentLabel: 'On this website',
    },
    brands: [
      { id: 'tours', name: 'Royal Event Tours', label: 'Travel', description: 'Bespoke journeys and Nile cruises for private guests and corporate groups. A licensed travel operation in Egypt.', href: '/cruises', external: false, accent: '#C3E850' },
      { id: 'wedding', name: 'Royal Event Wedding Planner', label: 'Weddings', description: 'From an intimate seaside ceremony to a large wedding celebration: planning, design and attention to each couple’s story.', href: 'https://wedding-in-sharm.com/', external: true, accent: '#E3A8EA' },
      { id: 'mice', name: 'Royal Event for MICE', label: 'Events and conferences', description: 'Conferences, corporate trips and events in Egypt, bringing together programmes, logistics, design and technical production.', href: '/services', external: false, accent: '#B495DD' },
      { id: 'production', name: 'Royal Event Production', label: 'Photo, video and studios', description: 'Photography and video production, including studio shoots and podcasts at Podcast 360 Studios in Sharm El Sheikh.', href: 'https://podcast360studios.com/', external: true, accent: '#C3E850' },
    ],
  },
};
