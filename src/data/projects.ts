export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  url: string;
  imageAlt: string;
  mobileAlt: string;
  mobileHeight: number;
  accent: string;
}

export const projects: Project[] = [
  {
    id: "liberty-stom",
    number: "01",
    name: "LIBERTY STOM",
    category: "Стоматология · Концепт",
    description:
      "На сайте клиники можно выбрать направление лечения, познакомиться с врачом и найти ближайший из трёх филиалов в Астане.",
    tags: ["React", "TypeScript"],
    url: "https://liberty-stom-blue.vercel.app/",
    imageAlt: "Главная Liberty Stom с фотографией консультации и ссылкой на запись",
    mobileAlt: "Каталог услуг Liberty Stom на телефоне с ценами на имплантацию и брекеты",
    mobileHeight: 1140,
    accent: "#DFE4DA",
  },
  {
    id: "aisdent",
    number: "02",
    name: "AISDENT",
    category: "Семейная стоматология",
    description:
      "На одной странице собраны цены на лечение и профили врачей. На телефоне кнопки звонка и записи закреплены внизу экрана.",
    tags: ["React", "TypeScript"],
    url: "https://aisdent-j8gc.vercel.app/",
    imageAlt: "Главная Ais Dent с фотографией детского приёма и кнопками связи",
    mobileAlt: "Ais Dent на телефоне, внизу экрана закреплена панель записи",
    mobileHeight: 1080,
    accent: "#DCE3EB",
  },
  {
    id: "impala-beauty",
    number: "03",
    name: "IMPALA BEAUTY BRAND",
    category: "Салон красоты",
    description:
      "Фотографии показывают, как выглядит салон в Астане. На той же странице можно выбрать процедуру, узнать цену и записаться.",
    tags: ["React", "TypeScript"],
    url: "https://impala-psi.vercel.app/",
    imageAlt: "Главная Impala Beauty Brand с фотографией входа в салон и светлым шрифтом на тёмном фоне",
    mobileAlt: "Мобильная главная Impala с кнопкой записи поверх фотографии салона",
    mobileHeight: 1080,
    accent: "#DCCFC1",
  },
];
