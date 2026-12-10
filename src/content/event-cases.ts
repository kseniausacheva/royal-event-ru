export interface EventCaseSection {
  title: string;
  paragraphs: string[];
}

export interface EventCaseDay {
  date: string;
  title: string;
  items: string[];
}

export interface EventCase {
  id: string;
  client: string;
  people: string;
  desc: string;
  fullDesc: string;
  image: string;
  seoTitle?: string;
  duration?: string;
  location?: string;
  sections?: EventCaseSection[];
  itinerary?: EventCaseDay[];
  gallery?: string[];
  galleryTitle?: string;
  videos?: Array<{
    url: string;
    poster?: string;
    type: 'horizontal' | 'vertical';
  }>;
}

const mediaBase = '/videos/events-2026';
const alfaVideoNames = [
  'alfa-bank-giza',
  'alfa-bank-pyramids-quest',
  'alfa-bank-quest-highlights',
  'alfa-bank-gem',
  'alfa-bank-cairo-day-one',
  'alfa-bank-cairo-evening',
  'alfa-bank-evening-show',
  'alfa-bank-live-music',
  'alfa-bank-fayoum-day',
  'alfa-bank-desert-safari',
  'alfa-bank-sandboarding',
];

const alfaVideos: NonNullable<EventCase['videos']> = alfaVideoNames.map((name) => ({
  url: `${mediaBase}/${name}.mp4`,
  poster: `${mediaBase}/${name}.jpg`,
  type: 'vertical',
}));

const alfaGallery = [
  `${mediaBase}/alfa-bank-giza.jpg`,
  `${mediaBase}/alfa-bank-pyramids-quest.jpg`,
  `${mediaBase}/alfa-bank-gem.jpg`,
  `${mediaBase}/alfa-bank-cairo-evening.jpg`,
  `${mediaBase}/alfa-bank-fayoum-day.jpg`,
  `${mediaBase}/alfa-bank-sandboarding.jpg`,
];

export const alfaBankEgyptCaseRu: EventCase = {
  id: 'alfa-bank-egypt',
  client: 'Альфа-Банк — Египет',
  people: '35 человек',
  desc: 'Корпоративная поездка для 35 участников: «Код пирамид», GEM, ужин в Lucida, Нил и пустыня Фаюма.',
  fullDesc: 'С 14 по 18 октября 2026 года мы организовали корпоративную поездку команды Альфа-Банка в Египет. Для 35 участников между прилётом и вылетом прошли три насыщенных дня: командный квест у пирамид, Большой Египетский музей, вечерняя программа и Фаюм.',
  image: `${mediaBase}/alfa-bank-giza.jpg`,
  seoTitle: 'Альфа-Банк: корпоративная поездка в Египет',
  duration: '14–18 октября 2026',
  location: 'Каир · Гиза · Фаюм',
  sections: [
    {
      title: 'Задача',
      paragraphs: [
        'Объединить в одной поездке культурную программу и совместный отдых для 35 участников: от пирамид Гизы и Большого Египетского музея до Фаюма. В расписании было предусмотрено время на отдых между активностями.',
      ],
    },
    {
      title: 'Как прошла программа',
      paragraphs: [
        'В Гизе участники увидели пирамиды, прошли командный квест «Код пирамид» и пообедали. Вечером состоялся ужин в Lucida; квиз на ужине был от заказчика.',
        'Следующий день начался с экскурсии с гидом в Большом Египетском музее (GEM). После отдыха группа отправилась на прогулку на лодке по Нилу. На 17 октября пришлась поездка в Фаюм: джипы с водителями, сэндбординг и обед.',
      ],
    },
    {
      title: 'Результат',
      paragraphs: [
        '35 участников прошли маршрут Каир — Гиза — Фаюм в рамках единой корпоративной поездки. В программе чередовались экскурсии, командная игра и совместный отдых: от квеста у пирамид до прогулки по Нилу и сэндбординга в пустыне.',
      ],
    },
  ],
  itinerary: [
    {
      date: '14 октября',
      title: 'Прилёт в Каир',
      items: ['Прибытие в аэропорт, трансфер и размещение в отеле.'],
    },
    {
      date: '15 октября',
      title: 'Пирамиды, квест и вечер в Lucida',
      items: [
        'Пирамиды Гизы и командный квест «Код пирамид».',
        'Обед.',
        'Ужин в Lucida и квиз от заказчика.',
      ],
    },
    {
      date: '16 октября',
      title: 'Большой Египетский музей и Нил',
      items: [
        'Экскурсия с гидом в GEM.',
        'Время на отдых, затем прогулка на лодке по Нилу.',
      ],
    },
    {
      date: '17 октября',
      title: 'День в Фаюме',
      items: ['Поездка на джипах с водителями, сэндбординг и обед.'],
    },
    {
      date: '18 октября',
      title: 'Вылет',
      items: ['Трансфер в аэропорт.'],
    },
  ],
  gallery: alfaGallery,
  galleryTitle: 'Кадры поездки',
  videos: alfaVideos,
};

export const alfaBankEgyptCaseEn: EventCase = {
  id: 'alfa-bank-egypt',
  client: 'Alfa-Bank — Egypt',
  people: '35 guests',
  desc: 'A corporate trip for 35 guests: The Pyramid Code, GEM, dinner at Lucida, the Nile and the Fayoum desert.',
  fullDesc: 'From 14 to 18 October 2026, we organised a corporate trip to Egypt for 35 Alfa-Bank guests. Between arrival and departure, three full days brought together a team quest at the pyramids, the Grand Egyptian Museum, evening activities and Fayoum.',
  image: `${mediaBase}/alfa-bank-giza.jpg`,
  seoTitle: 'Alfa-Bank: Corporate Trip to Egypt',
  duration: '14–18 October 2026',
  location: 'Cairo · Giza · Fayoum',
  sections: [
    {
      title: 'The brief',
      paragraphs: [
        'Bring cultural visits and time together into one trip for 35 guests, from the Pyramids of Giza and the Grand Egyptian Museum to Fayoum. The schedule included time to rest between activities.',
      ],
    },
    {
      title: 'The programme',
      paragraphs: [
        'In Giza, the group visited the pyramids, took part in The Pyramid Code team quest and had lunch. Dinner took place at Lucida that evening, with a quiz provided by the client.',
        'The following day began with a guided visit to the Grand Egyptian Museum (GEM). After some rest, the group went for a boat ride on the Nile. On 17 October, the itinerary moved to Fayoum: jeeps with drivers, sandboarding and lunch.',
      ],
    },
    {
      title: 'The result',
      paragraphs: [
        'The 35 guests followed a Cairo — Giza — Fayoum route as one corporate trip. Guided visits, team activities and time together ranged from the pyramid quest to a Nile boat ride and sandboarding in the desert.',
      ],
    },
  ],
  itinerary: [
    {
      date: '14 October',
      title: 'Arrival in Cairo',
      items: ['Airport arrival, transfer and hotel check-in.'],
    },
    {
      date: '15 October',
      title: 'Pyramids, a team quest and Lucida',
      items: [
        'The Pyramids of Giza and The Pyramid Code team quest.',
        'Lunch.',
        'Dinner at Lucida and a quiz provided by the client.',
      ],
    },
    {
      date: '16 October',
      title: 'The Grand Egyptian Museum and the Nile',
      items: ['A guided visit to GEM.', 'Time to rest, followed by a boat ride on the Nile.'],
    },
    {
      date: '17 October',
      title: 'A day in Fayoum',
      items: ['A jeep trip with drivers, sandboarding and lunch.'],
    },
    {
      date: '18 October',
      title: 'Departure',
      items: ['Transfer to the airport.'],
    },
  ],
  gallery: alfaGallery,
  galleryTitle: 'Frames from the trip',
  videos: alfaVideos,
};

const topXpPhotos = '/cases/top-xp';
const topXpGallery = [
  `${topXpPhotos}/venue.webp`,
  `${topXpPhotos}/stage.webp`,
  `${topXpPhotos}/branding.webp`,
  `${topXpPhotos}/lounge.webp`,
];
const topXpVideos: NonNullable<EventCase['videos']> = [
  'topxp-behind-the-scenes',
  'topxp-gala-preparation',
].map((name) => ({
  url: `${mediaBase}/${name}.mp4`,
  poster: `${mediaBase}/${name}.jpg`,
  type: 'vertical',
}));

export const topXpCaseRu: EventCase = {
  id: 'top-xp',
  client: 'TOP XP — конференц-поездка в Египет',
  people: '100 человек',
  desc: 'Конференц-поездка для бразильской инвестиционной компании: 100 участников и гала-вечер у моря в чёрно-золотом оформлении.',
  fullDesc: 'Для TOP XP мы организовали конференц-поездку в Египет на 100 участников из бразильской инвестиционной компании. Один из эпизодов проекта — гала-вечер у моря: открытая площадка, сценический свет, большие экраны и оформление в чёрно-золотой палитре.',
  image: `${topXpPhotos}/venue.webp`,
  seoTitle: 'TOP XP: конференц-поездка в Египет на 100 человек',
  duration: '2026',
  location: 'Египет',
  sections: [
    {
      title: 'Задача',
      paragraphs: ['Организовать конференц-поездку для 100 участников бразильской инвестиционной компании и создать выразительную площадку для гала-вечера TOP XP.'],
    },
    {
      title: 'Пространство гала-вечера',
      paragraphs: [
        'Чёрные драпировки с золотой бахромой, люстры и круглые банкетные столы собрали пространство в единой палитре. Отдельные лаунж-зоны с мягкими диванами дополнили банкетную рассадку.',
        'Сцена с LED-экраном, светом и звуком стала центром вечерней площадки. Брендированная инсталляция «TOP XP in Egypt 2026» связывала оформление с событием.',
      ],
    },
    {
      title: 'Событие в деталях',
      paragraphs: ['На фотографиях — общий вид площадки, сцена, брендированная инсталляция и лаунж-зона. В видео показываем подготовку гала-вечера и работу за кулисами проекта.'],
    },
  ],
  gallery: topXpGallery,
  galleryTitle: 'Гала-вечер TOP XP: площадка и оформление',
  videos: topXpVideos,
};

export const topXpCaseEn: EventCase = {
  id: 'top-xp',
  client: 'TOP XP — Conference Trip to Egypt',
  people: '100 guests',
  desc: 'A conference trip for a Brazilian investment company: 100 guests and a seaside gala in black and gold.',
  fullDesc: 'For TOP XP, we organised a conference trip to Egypt for 100 guests from a Brazilian investment company. One part of the project was a seaside gala: an outdoor venue, stage lighting, LED screens and a black-and-gold design.',
  image: `${topXpPhotos}/venue.webp`,
  seoTitle: 'TOP XP: Conference Trip to Egypt for 100 Guests',
  duration: '2026',
  location: 'Egypt',
  sections: [
    {
      title: 'The brief',
      paragraphs: ['Organise a conference trip for 100 guests from a Brazilian investment company and create a distinctive setting for the TOP XP gala.'],
    },
    {
      title: 'The gala setting',
      paragraphs: [
        'Black drapes with gold fringe, chandeliers and round banquet tables brought the venue together in one palette. Separate lounge areas with soft sofas complemented the banquet seating.',
        'A stage with an LED screen, lighting and sound formed the focal point of the evening venue. A branded “TOP XP in Egypt 2026” installation connected the design to the event.',
      ],
    },
    {
      title: 'A closer look',
      paragraphs: ['The photographs show the venue, stage, branded installation and lounge area. The videos take you behind the scenes during preparations for the gala.'],
    },
  ],
  gallery: topXpGallery,
  galleryTitle: 'The TOP XP gala: venue and design',
  videos: topXpVideos,
};
