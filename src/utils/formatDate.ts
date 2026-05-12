export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);

  if (isNaN(date.getTime())) {
    throw new Error('Invalid date');
  }

  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  // Массив с названиями месяцев
  const months = [
    'янв', 'фев', 'мар', 'апр', 'мая', 'июн',
    'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
  ];

  // Для месяца "мая" используем полную форму без точки
  const monthName = month === 4 ? 'мая' : `${months[month]}.`;

  return `${day} ${monthName} ${year}`;
};
