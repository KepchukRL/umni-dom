// Константы для комнат
export const ROOMS = {
  kitchen: 'Кухня',
  living: 'Зал',
  toilet: 'Туалет',
  bathroom: 'Ванна',
  bedroom: 'Спальня',
  hallway: 'Коридор'
};

// Цвета для комнат
export const ROOM_COLORS = {
  kitchen: '#FF6B6B',
  living: '#4ECDC4',
  toilet: '#45B7D1',
  bathroom: '#96CEB4',
  bedroom: '#FFEAA7',
  hallway: '#D4A5A5'
};

// Типы виджетов
export const WIDGET_TYPES = [
  { value: 'Лампа', label: 'Лампа', icon: '💡' },
  { value: 'Розетка', label: 'Розетка', icon: '⚡' },
  { value: 'Влажность', label: 'Влажность', icon: '💧' },
  { value: 'Датчик движения', label: 'Датчик движения', icon: '🚶' },
  { value: 'Потребление', label: 'Потребление', icon: '📊' },
  { value: 'Ёмкость аккумулятора', label: 'Ёмкость аккумулятора', icon: '🔋' },
  { value: 'Замок', label: 'Замок', icon: '🔒' }
];

// Диапазоны для метрик
export const METRIC_RANGES = {
  consumption: { min: 250, max: 1150, step: 60 },
  outsideTemp: { min: -10, max: 0, step: 1 },
  insideTemp: { min: 16, max: 28, step: 2 },
  humidity: { min: 40, max: 60, step: 2 },
  internetSpeed: { min: 95, max: 125, step: 10 }
};

// Часовые пояса
export const TIMEZONES = [
  'Europe/Moscow',
  'Europe/Kaliningrad',
  'Europe/Samara',
  'Asia/Yekaterinburg',
  'Asia/Omsk',
  'Asia/Krasnoyarsk',
  'Asia/Irkutsk',
  'Asia/Yakutsk',
  'Asia/Vladivostok',
  'Asia/Kamchatka',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
  'Asia/Tokyo',
  'Asia/Shanghai'
];