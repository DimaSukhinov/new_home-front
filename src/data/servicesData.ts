import {ServiceTypes} from "@/types/ServicesType";
import {StaticImageData} from "next/image";

import cleaningImg from '../../public/cleaning.webp';

export interface ProcessStep {
  title: string;
  description: string;
}

export interface ServiceBannerType {
  title: string;
  subtitle: string;
  image: StaticImageData;
}

export const getProcessSteps = (type: ServiceTypes) => {
  if (type === 'cleaning') return cleaningSteps;
  if (type === 'handyman') return handymanSteps;
  if (type === 'moving') return movingSteps;
};

export const cleaningSteps: ProcessStep[] = [
  {
    title: 'Рассчитайте стоимость',
    description: 'Укажите тип уборки, допуслуги и размер помещения, чтобы заказать клининг'
  },
  {
    title: 'Встретьте клинеров в нужное время',
    description: 'К вам приедут специалисты компании и сделают уборку'
  },
  {
    title: 'Согласуйте детали уборки',
    description: 'С вами свяжется менеджер, чтобы уточнить время приезда клинеров и ваши пожелания'
  },
  {
    title: 'Оцените результат и оплатите услугу',
    description: 'После окончания уборки вы проверите качество работы и оплатите её'
  }
];

export const handymanSteps: ProcessStep[] = [
  {
    title: 'Рассчитайте стоимость',
    description: 'Укажите тип уборки, допуслуги и размер помещения, чтобы заказать клининг'
  },
  // {
  //   title: 'Встретьте клинеров в нужное время',
  //   description: 'К вам приедут специалисты компании и сделают уборку'
  // },
  // {
  //   title: 'Согласуйте детали уборки',
  //   description: 'С вами свяжется менеджер, чтобы уточнить время приезда клинеров и ваши пожелания'
  // },
  // {
  //   title: 'Оцените результат и оплатите услугу',
  //   description: 'После окончания уборки вы проверите качество работы и оплатите её'
  // }
];

export const movingSteps: ProcessStep[] = [
  {
    title: 'Подбор',
    description: 'Вы сами выберете количество грузчиков и тип машины'
  },
  {
    title: 'Упаковка',
    description: 'Упаковку вы также сможете выбрать сами, грузчики привезут ее с собой'
  },
  {
    title: 'Перевозка',
    description: 'В машинах есть крепления, которые надежно удержат мебель и технику'
  },
  {
    title: 'Разгрузка',
    description: 'Грузчики занесут вещи в квартиру, расставят мебель и технику'
  }
];

export const getBannerData = (type: ServiceTypes) => {
  if (type === 'cleaning') return cleaningBanner;
  if (type === 'handyman') return handymanBanner;
  if (type === 'moving') return movingBanner;
};

export const cleaningBanner: ServiceBannerType = {
  title: 'Уборка разной сложности',
  subtitle: 'Сравните предложения от клининговых компаний и выберите подходящее',
  image: cleaningImg,
};

export const handymanBanner: ServiceBannerType = {
  title: 'Мастер на час',
  subtitle: 'Работа любой сложности',
  image: cleaningImg,
};

export const movingBanner: ServiceBannerType = {
  title: 'Переезд — легко и удобно',
  subtitle: 'Переезд и перевозка вещей по всей стране, безопасно и с прозрачным расчётом стоимости',
  image: cleaningImg,
};
