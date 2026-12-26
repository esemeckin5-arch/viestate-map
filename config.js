/* Настройки карты. Меняются без правки app.js. */
window.VIMAP_CONFIG = {
  dataUrl: 'data/',            // папка с JSON-файлами данных
  remoteUrl: '',               // для вшитой версии: адрес папки со свежими данными, заполняет программа
  defaultLang: 'el',           // язык, если в адресе нет ?lang=ru|el|en
  site: 'https://www.viestate.gr',
  // Телефон агентства для кнопки «Позвонить» в карточке объекта на телефоне. '' = без кнопки.
  phone: '+306947344326',
  // Страницы сайта с заявкой на поиск недвижимости. {} = без ссылки.
  request: { el: '/el/zitisiAkinitou', ru: '/ru/poiskNedvizhimosti', en: '/en/searchEnquiry/create' },
  // Адрес страницы сайта с картой для кнопки «Поделиться». '' = карта определит его сама.
  pageUrl: '',
  // Метки «Новое» (14 дней) и «Цена снижена» (30 дней) у объектов. false = не показывать.
  badges: true,
  // Дополнительная подложка с улицами, например MapTiler/Mapbox с ключом. '' = своя схема, с ней карта быстрее.
  tiles: '',
  tilesAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  // Подпись источника у цен предложений: 'link' = имя и ссылка, 'name' = имя, 'off' = не показывать.
  askCredit: 'off',
  // Официальная выгрузка объектов города (формат в README). Пусто = показываются только объекты агентства.
  cityFeed: ''
};
