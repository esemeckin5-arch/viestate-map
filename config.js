/* Настройки карты. Меняются без правки app.js. */
window.VIMAP_CONFIG = {
  dataUrl: 'data/',            // папка с JSON-файлами данных
  remoteUrl: '',               // для вшитой версии: адрес папки со свежими данными, заполняет программа
  defaultLang: 'el',           // язык, если в адресе нет ?lang=ru|el|en
  site: 'https://www.viestate.gr',
  // Подложка с улицами. Можно заменить на MapTiler/Mapbox с ключом. '' = только встроенная схема.
  tiles: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  tilesAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  // Подпись источника у цен предложений: 'link' = имя и ссылка, 'name' = имя, 'off' = не показывать.
  askCredit: 'off',
  // Официальная выгрузка объектов города (формат в README). Пусто = слой не показывается.
  cityFeed: ''
};
