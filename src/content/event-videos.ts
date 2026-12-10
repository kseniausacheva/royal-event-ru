// Новые мероприятия: один список медиа для русской и английской главной.
// Главное горизонтальное видео TOPXP добавляется отдельным featured-элементом,
// когда будет предоставлен исходный файл. Текущие ролики сохраняют свой формат.
const eventReels = [
  {
    "id": 21,
    "slug": "topxp-behind-the-scenes",
    "ru": "TOP XP · за кулисами события",
    "en": "TOP XP · Behind the Scenes"
  },
  {
    "id": 18,
    "slug": "alfa-bank-evening-show",
    "ru": "Альфа Банк · вечеринка в Moods",
    "en": "Alfa Bank · Party at Moods"
  },
  {
    "id": 14,
    "slug": "alfa-bank-quest-highlights",
    "ru": "Альфа Банк · внутри пирамиды",
    "en": "Alfa Bank · Inside the Pyramid"
  },
  {
    "id": 9,
    "slug": "alfa-bank-pyramids-quest",
    "ru": "Альфа Банк · «Код пирамид»",
    "en": "Alfa Bank · The Pyramid Code"
  },
  {
    "id": 10,
    "slug": "alfa-bank-giza",
    "ru": "Альфа Банк · пирамиды Гизы",
    "en": "Alfa Bank · Pyramids of Giza"
  },
  {
    "id": 11,
    "slug": "alfa-bank-gem",
    "ru": "Альфа Банк · GEM",
    "en": "Alfa Bank · Grand Egyptian Museum"
  },
  {
    "id": 13,
    "slug": "alfa-bank-cairo-day-one",
    "ru": "Альфа Банк · первый день в Каире",
    "en": "Alfa Bank · First Day in Cairo"
  },
  {
    "id": 12,
    "slug": "alfa-bank-cairo-evening",
    "ru": "Альфа Банк · вечер в Каире",
    "en": "Alfa Bank · An Evening in Cairo"
  },
  {
    "id": 15,
    "slug": "alfa-bank-fayoum-day",
    "ru": "Альфа Банк · путешествие в Фаюм",
    "en": "Alfa Bank · A Day in Fayoum"
  },
  {
    "id": 16,
    "slug": "alfa-bank-desert-safari",
    "ru": "Альфа Банк · сафари в пустыне",
    "en": "Alfa Bank · Desert Safari"
  },
  {
    "id": 17,
    "slug": "alfa-bank-sandboarding",
    "ru": "Альфа Банк · сэндбординг",
    "en": "Alfa Bank · Sandboarding"
  },
  {
    "id": 19,
    "slug": "alfa-bank-live-music",
    "ru": "Альфа Банк · живая музыка",
    "en": "Alfa Bank · Live Music"
  },
  {
    "id": 20,
    "slug": "topxp-gala-preparation",
    "ru": "TOP XP · подготовка гала-ужина",
    "en": "TOP XP · Gala Dinner Preparation"
  }
];

export const eventVideosFor = (language: 'ru' | 'en') => eventReels.map((video) => ({
  id: video.id,
  url: `/videos/events-2026/${video.slug}.mp4`,
  poster: `/videos/events-2026/${video.slug}.jpg`,
  previewUrl: `/videos/events-2026/${video.slug}-preview.mp4`,
  orientation: 'portrait' as const,
  label: video[language],
}));
