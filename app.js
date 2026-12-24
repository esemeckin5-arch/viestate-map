/* Vi.Estate: интерактивная карта Салоник. Без сборки и зависимостей, кроме Leaflet 1.9.4. */
(function(){
'use strict';
var C=window.VIMAP_CONFIG||{},Q=new URLSearchParams(location.search),H=new URLSearchParams(location.hash.slice(1));
var LANGS=['ru','el','en'];
var up='';try{up=parent!==window&&(parent.location.pathname.match(/^\/(ru|el|en)(\/|$)/)||[])[1]||''}catch(e){}
var lang=[Q.get('lang'),H.get('lang'),up,C.defaultLang,'el'].find(function(l){return LANGS.indexOf(l)>=0});
var I={
ru:{capT:'Тип',capR:'Готовность',capG:'Регион',rdy:{done:'Готовые',uc:'Строится'},noUc:'Строящееся жильё в аренду не сдают',moreP:'Ещё параметры',ind:'Другой показатель',srcP:'Откуда цена продажи',noR:'Готовность не указана на сайте у объектов: ',pm:'€/м²',ar:'Площадь',rs:'Комнаты',bt:'Ванные',dt:'Детали',sq:'кв.м.',mp:'На карте',avd:'Средняя цена предложений в районе',city:'Салоники',agency:'Vi.Estate',leadCity:'Районы города: цены, инфраструктура и жильё',leadAg:'Объекты агентства Vi.Estate на карте',
sale:'Покупка',rent:'Аренда',yld:'Доходность',yoy:'Рост цены за год',all:'Все',avg:'Предложения',rd:{s:'Сделки',m:'Сделки, €/м²',mid:'Половина сделок в пределах',old:'Дома старше 25 лет',fresh:'Дома до 10 лет',note:'Медиана по квартирам. В скобках число сделок. Цена взята из договоров и может быть ниже фактической',n:'сделок',wide:'Отдельных данных по району мало или нет, показана зона',src:'Министерство финансов Греции, реестр сделок'},shell:'Под отделку',fin:'С отделкой',
groups:{centre:'Центр',east:'Восток','east-coast':'Восточное побережье',north:'Север',west:'Запад'},find:'Найти район',filters:'Фильтры',reset:'Сбросить фильтры',
maxSale:'Продажа до',maxRent:'Аренда до',maxPrice:'Цена до',any:'Любая',anyF:'Любой',purpose:'Для чего',
tags:{live:'Жить самому',family:'Семья с детьми',students:'Студенты',invest:'Инвестиции',long:'Долгая аренда',short:'Посуточно'},
near:'Рядом',nearO:{sea:'Море до 1 км',center:'Центр до 3 км',metro:'Метро до 1 км',school:'5+ школ',uni:'Университет'},
shown:'Подходит районов',ofn:'из',none:'Ничего не подошло. Смягчите фильтры.',nd:'Нет данных',
layers:'Слои',L:{obj:'Объекты Vi.Estate',city:'Объекты города',newb:'Только новостройки',metro:'Метро',bus:'Остановки автобусов',school:'Школы',uni:'Университеты',clinic:'Больницы и клиники',mall:'Торговые центры',park:'Парки',beach:'Пляжи',proj:'Будущие проекты'},
busZoom:'Приблизьте карту, чтобы увидеть остановки',
mSale:'Продажа, €/м²',mRent:'Аренда, €/м² в мес.',mYld:'Доходность в год',mYoy:'Цена за год',
range:'Минимум и максимум',newR:'Новостройки',oldR:'Дома старше 25 лет',rentNew:'Аренда, новостройки',rentOld:'Аренда, дома старше 25 лет',
byCond:'Цена по состоянию',condNote:'Медиана цен предложений Vi.Estate, €/м². В скобках число объектов.',
cond:{reno:'Под капитальный ремонт',cosm:'Под косметический ремонт',shell:'Новостройка без отделки',ready:'С готовой отделкой',renov:'После полного ремонта',newfin:'Новостройка с отделкой',uc:'Новостройка, строится'},
deals:'Цены реальных сделок',dealsBelt:{city:'муниципалитет Салоники',west:'запад города',east:'восток города'},dNew:'Новые дома',dOld:'Дома старше 5 лет',
str:'Посуточная аренда',strCity:'По городу в целом, не по району',adr:'Средняя цена за ночь',occ:'Загрузка',yr:'Доход в год на объект',
pros:'Плюсы',cons:'Минусы',dist:'Расстояния по прямой',dc:'До центра',ds:'До моря',da:'До аэропорта',dm:'Ближайшее метро',
infra:'Инфраструктура в районе',i:{metro:'Станции метро',bus:'Остановки автобусов',school:'Школы',kinder:'Детские сады',uni:'Вузы и кампусы',clinic:'Больницы и клиники',shop:'Супермаркеты',park:'Парки, га'},
objs:'Объекты в районе',noObj:'Сейчас у агентства нет объектов в этом районе.',allAg:'Все объекты Vi.Estate',showOn:'Показать на карте',
calc:'Калькулятор',m2:'Площадь, м²',buy:'Покупка',rentM:'Аренда в месяц',
ak:{t:'Цены предложений, аренда и рост',y:'Ориентиры на',g:'рост',to:'к',ck:'сверено',m:'методика и первоисточники описаны на карте автора',cT:'Оценка по состоянию',no:'Нужен ремонт',reno:'С ремонтом',neu:'Новостройка или полная реконструкция',cN:'Расчётная оценка: средняя цена района с поправкой на состояние, не данные о продажах',rm:'Аренда, €/м² в мес.',ry:'Аренда в год',est:'оценка по соседним районам',near:'рост по соседней зоне',yT:'Доходность, расчёт',yN:'Аренда за год к средней цене предложений, до налогов и расходов. Наш расчёт',vs:'Объекты Vi.Estate, продажа',vr:'Объекты Vi.Estate, аренда',av:'Средняя цена предложений',mid:'На карте аренда показана по середине диапазона',avs:'средняя цена'},offer:'Цены предложений, не сделок',zone:'Зона',wide:'Отдельной цифры для района нет, показана более широкая зона',upd:'обновлено',src:'Источник',
addC:'Добавить к сравнению',rmC:'Убрать из сравнения',cmp:'Сравнить',cmpT:'Сравнение районов',cmpN:'Выбрано районов',cmpMax:'Можно сравнить до 4 районов',close:'Закрыть',back:'К списку районов',
prices:'Цены',tr:'Транспорт и расстояния',deal:'Сделка',buyD:'Продажа',rentD:'Аренда',type:'Тип жилья',
types:{flat:'Квартира',maisonette:'Мезонет',villa:'Вилла',house:'Дом',studio:'Студия',loft:'Лофт'},
state:'Состояние',market:'Рынок',prim:'Первичный',sec:'Вторичный',rooms:'Спальни от',found:'Объектов',ask:'–',bnd:'Граница',bs:{mun:'Градостроительная единица мэрии Салоник, ФЕК 199/Δ/2024',part:'По градостроительным единицам мэрии и общинам, линия с соседним районом приблизительная',elstat:'Граница общины, ELSTAT 2021',osm:'OpenStreetMap, официальной границы нет',approx:'Приблизительно по улицам, официальной границы нет',hand:'Изменена вручную'},mo:'/мес.',bd:'спальни',fl:'этаж',approx:'Место показано примерно',open:'Открыть объявление',thess:'Салоники',halk:'Халкидики',region:'Где',
price:'Цена',noGeo:'без точки на карте',km:'км',perN:'€ за ночь',err:'Не удалось загрузить данные карты. Обновите страницу.',opened:'открыта в',photo:'Фото',approxB:'Границы: мэрия Салоник, ELSTAT 2021, OpenStreetMap. У районов без официальной границы это указано в карточке.',less3:'Нет данных: меньше 3 объектов',less:'меньше',more:'больше'},
el:{capT:'Τύπος',capR:'Στάδιο κατασκευής',capG:'Περιοχή',rdy:{done:'Έτοιμα',uc:'Υπό κατασκευή'},noUc:'Τα ακίνητα υπό κατασκευή δεν ενοικιάζονται',moreP:'Περισσότερα κριτήρια',ind:'Άλλος δείκτης',srcP:'Πηγή τιμής πώλησης',noR:'Ακίνητα χωρίς δηλωμένη κατάσταση στον ιστότοπο: ',pm:'€/τ.μ.',ar:'Εμβαδόν',rs:'Δωμάτια',bt:'Μπάνια',dt:'Λεπτομέρειες',sq:'τ.μ.',mp:'Στον χάρτη',avd:'Μέση ζητούμενη τιμή στην περιοχή',city:'Θεσσαλονίκη',agency:'Vi.Estate',leadCity:'Περιοχές της πόλης: τιμές, υποδομές και κατοικία',leadAg:'Τα ακίνητα της Vi.Estate στον χάρτη',
sale:'Αγορά',rent:'Ενοίκιο',yld:'Απόδοση',yoy:'Μεταβολή τιμής',all:'Όλες',avg:'Ζητούμενες',rd:{s:'Πωλήσεις',m:'Συναλλαγές, €/τ.μ.',mid:'Οι μισές συναλλαγές κυμαίνονται',old:'Κτίρια άνω των 25 ετών',fresh:'Κτίρια έως 10 ετών',note:'Διάμεση τιμή διαμερισμάτων. Σε παρένθεση το πλήθος συναλλαγών. Η τιμή προέρχεται από τα συμβόλαια και μπορεί να είναι χαμηλότερη από την πραγματική',n:'συναλλαγές',wide:'Δεν υπάρχουν αρκετά στοιχεία μόνο για την περιοχή, εμφανίζεται η ζώνη',src:'Υπουργείο Οικονομικών, Μητρώο Αξιών Μεταβιβάσεων Ακινήτων'},shell:'Ημιτελή',fin:'Έτοιμα',
groups:{centre:'Κέντρο',east:'Ανατολικά','east-coast':'Ανατολική ακτή',north:'Βόρεια',west:'Δυτικά'},find:'Βρείτε περιοχή',filters:'Φίλτρα',reset:'Καθαρισμός φίλτρων',
maxSale:'Πώληση έως',maxRent:'Ενοίκιο έως',maxPrice:'Τιμή έως',any:'Οποιαδήποτε',anyF:'Όλα',purpose:'Σκοπός',
tags:{live:'Ιδιοκατοίκηση',family:'Οικογένεια',students:'Φοιτητές',invest:'Επένδυση',long:'Μακροχρόνια',short:'Βραχυχρόνια'},
near:'Κοντά σε',nearO:{sea:'Θάλασσα έως 1 χλμ.',center:'Κέντρο έως 3 χλμ.',metro:'Μετρό έως 1 χλμ.',school:'5+ σχολεία',uni:'Πανεπιστήμιο'},
shown:'Περιοχές που ταιριάζουν',ofn:'από',none:'Δεν βρέθηκε τίποτα. Χαλαρώστε τα φίλτρα.',nd:'Δεν υπάρχουν στοιχεία',
layers:'Επίπεδα',L:{obj:'Ακίνητα Vi.Estate',city:'Ακίνητα πόλης',newb:'Μόνο νεόδμητα',metro:'Μετρό',bus:'Στάσεις λεωφορείων',school:'Σχολεία',uni:'Πανεπιστήμια',clinic:'Νοσοκομεία και κλινικές',mall:'Εμπορικά κέντρα',park:'Πάρκα',beach:'Παραλίες',proj:'Μελλοντικά έργα'},
busZoom:'Μεγεθύνετε τον χάρτη για να δείτε στάσεις',
mSale:'Πώληση, €/τ.μ.',mRent:'Ενοίκιο, €/τ.μ. τον μήνα',mYld:'Ετήσια απόδοση',mYoy:'Μεταβολή έτους',
range:'Ελάχιστη και μέγιστη',newR:'Νεόδμητα',oldR:'Κτίρια άνω των 25 ετών',rentNew:'Ενοίκιο, νεόδμητα',rentOld:'Ενοίκιο, άνω των 25 ετών',
byCond:'Τιμή ανά κατάσταση',condNote:'Διάμεση ζητούμενη τιμή ακινήτων Vi.Estate, €/τ.μ. Σε παρένθεση το πλήθος.',
cond:{reno:'Χρήζει πλήρους ανακαίνισης',cosm:'Χρήζει μικρών επισκευών',shell:'Νεόδμητο ημιτελές',ready:'Έτοιμο προς κατοίκηση',renov:'Πλήρως ανακαινισμένο',newfin:'Νεόδμητο έτοιμο',uc:'Νεόδμητο υπό κατασκευή'},
deals:'Τιμές πραγματικών συναλλαγών',dealsBelt:{city:'Δήμος Θεσσαλονίκης',west:'δυτική Θεσσαλονίκη',east:'ανατολική Θεσσαλονίκη'},dNew:'Νεόδμητα',dOld:'Άνω των 5 ετών',
str:'Βραχυχρόνια μίσθωση',strCity:'Για όλη την πόλη, όχι για την περιοχή',adr:'Μέση τιμή διανυκτέρευσης',occ:'Πληρότητα',yr:'Ετήσιο έσοδο ανά ακίνητο',
pros:'Πλεονεκτήματα',cons:'Μειονεκτήματα',dist:'Αποστάσεις σε ευθεία',dc:'Από το κέντρο',ds:'Από τη θάλασσα',da:'Από το αεροδρόμιο',dm:'Κοντινότερο μετρό',
infra:'Υποδομές στην περιοχή',i:{metro:'Σταθμοί μετρό',bus:'Στάσεις λεωφορείων',school:'Σχολεία',kinder:'Νηπιαγωγεία',uni:'Πανεπιστημιακές μονάδες',clinic:'Νοσοκομεία και κλινικές',shop:'Σούπερ μάρκετ',park:'Πάρκα, εκτάρια'},
objs:'Ακίνητα στην περιοχή',noObj:'Το γραφείο δεν έχει τώρα ακίνητα σε αυτή την περιοχή.',allAg:'Όλα τα ακίνητα Vi.Estate',showOn:'Προβολή στον χάρτη',
calc:'Υπολογισμός',m2:'Εμβαδόν, τ.μ.',buy:'Αγορά',rentM:'Ενοίκιο ανά μήνα',
ak:{t:'Ζητούμενες τιμές, ενοίκια και μεταβολή',y:'Ενδεικτικές τιμές',g:'μεταβολή',to:'έναντι',ck:'έλεγχος',m:'η μέθοδος και οι αρχικές πηγές αναφέρονται στον χάρτη της δημιουργού',cT:'Εκτίμηση ανά κατάσταση',no:'Χρήζει ανακαίνισης',reno:'Ανακαινισμένο',neu:'Νεόδμητο ή πλήρης ανακατασκευή',cN:'Υπολογιστική εκτίμηση: μέση τιμή της περιοχής προσαρμοσμένη στην κατάσταση, όχι στοιχεία πωλήσεων',rm:'Ενοίκιο, €/τ.μ. τον μήνα',ry:'Ενοίκιο ανά έτος',est:'εκτίμηση από γειτονικές περιοχές',near:'μεταβολή γειτονικής ζώνης',yT:'Απόδοση, υπολογισμός',yN:'Ετήσιο ενοίκιο προς τη μέση ζητούμενη τιμή, προ φόρων και εξόδων. Δικός μας υπολογισμός',vs:'Ακίνητα Vi.Estate, πώληση',vr:'Ακίνητα Vi.Estate, ενοικίαση',av:'Μέση ζητούμενη τιμή',mid:'Στον χάρτη το ενοίκιο εμφανίζεται στο μέσο του εύρους',avs:'μέση τιμή'},offer:'Ζητούμενες τιμές, όχι συναλλαγών',zone:'Ζώνη',wide:'Δεν υπάρχει ξεχωριστή τιμή για την περιοχή, εμφανίζεται ευρύτερη ζώνη',upd:'ενημέρωση',src:'Πηγή',
addC:'Προσθήκη στη σύγκριση',rmC:'Αφαίρεση από τη σύγκριση',cmp:'Σύγκριση',cmpT:'Σύγκριση περιοχών',cmpN:'Επιλεγμένες περιοχές',cmpMax:'Έως 4 περιοχές',close:'Κλείσιμο',back:'Στη λίστα περιοχών',
prices:'Τιμές',tr:'Μεταφορές και αποστάσεις',deal:'Συναλλαγή',buyD:'Πώληση',rentD:'Ενοικίαση',type:'Τύπος ακινήτου',
types:{flat:'Διαμέρισμα',maisonette:'Μεζονέτα',villa:'Βίλα',house:'Μονοκατοικία',studio:'Studio',loft:'Loft'},
state:'Κατάσταση',market:'Αγορά',prim:'Νεόδμητα',sec:'Μεταχειρισμένα',rooms:'Υπνοδωμάτια από',found:'Ακίνητα',ask:'–',bnd:'Όριο',bs:{mun:'Πολεοδομική ενότητα Δήμου Θεσσαλονίκης, ΦΕΚ 199/Δ/2024',part:'Με βάση πολεοδομικές ενότητες και κοινότητες, η γραμμή με τη γειτονική περιοχή είναι κατά προσέγγιση',elstat:'Όριο δημοτικής κοινότητας, ΕΛΣΤΑΤ 2021',osm:'OpenStreetMap, δεν υπάρχει επίσημο όριο',approx:'Κατά προσέγγιση με βάση τους δρόμους, δεν υπάρχει επίσημο όριο',hand:'Τροποποιήθηκε χειροκίνητα'},mo:'/μήνα',bd:'υ/δ',fl:'όροφος',approx:'Η θέση είναι κατά προσέγγιση',open:'Προβολή αγγελίας',thess:'Θεσσαλονίκη',halk:'Χαλκιδική',region:'Τοποθεσία',
price:'Τιμή',noGeo:'χωρίς σημείο στον χάρτη',km:'χλμ.',perN:'€ ανά νύχτα',err:'Η φόρτωση των δεδομένων απέτυχε. Ανανεώστε τη σελίδα.',opened:'σε λειτουργία από',photo:'Φωτογραφία',approxB:'Όρια: Δήμος Θεσσαλονίκης, ΕΛΣΤΑΤ 2021, OpenStreetMap. Όπου δεν υπάρχει επίσημο όριο, αναφέρεται στην καρτέλα.',less3:'Χωρίς στοιχεία: λιγότερα από 3 ακίνητα',less:'κάτω από',more:'πάνω από'},
en:{capT:'Type',capR:'Construction status',capG:'Region',rdy:{done:'Ready',uc:'Under construction'},noUc:'Homes under construction are not rented out',moreP:'More options',ind:'Other measure',srcP:'Sale price source',noR:'Properties with no status given on the website: ',pm:'€/m²',ar:'Area',rs:'Rooms',bt:'Bathrooms',dt:'Details',sq:'m²',mp:'On map',avd:'Average asking price in the district',city:'Thessaloniki',agency:'Vi.Estate',leadCity:'City districts: prices, amenities and housing',leadAg:'Vi.Estate properties on the map',
sale:'Buy',rent:'Rent',yld:'Yield',yoy:'Price change',all:'All',avg:'Asking',rd:{s:'Sales',m:'Sale deeds, €/m²',mid:'Half of all sales fall within',old:'Buildings over 25 years old',fresh:'Buildings up to 10 years old',note:'Median for apartments. Number of sales in brackets. Prices come from sale contracts and may be below the amount actually paid',n:'sales',wide:'Too little data for this district alone; showing the zone',src:'Greek Ministry of Finance, property transfer registry'},shell:'Unfinished',fin:'Finished',
groups:{centre:'Centre',east:'East','east-coast':'East coast',north:'North',west:'West'},find:'Find a district',filters:'Filters',reset:'Clear filters',
maxSale:'Sale up to',maxRent:'Rent up to',maxPrice:'Price up to',any:'Any',anyF:'Any',purpose:'Purpose',
tags:{live:'Own home',family:'Family',students:'Students',invest:'Investment',long:'Long let',short:'Short let'},
near:'Near',nearO:{sea:'Sea within 1 km',center:'Centre within 3 km',metro:'Metro within 1 km',school:'5+ schools',uni:'University'},
shown:'Matching districts',ofn:'of',none:'Nothing matched. Try looser filters.',nd:'No data',
layers:'Layers',L:{obj:'Vi.Estate properties',city:'City listings',newb:'New builds only',metro:'Metro',bus:'Bus stops',school:'Schools',uni:'Universities',clinic:'Hospitals and clinics',mall:'Shopping centres',park:'Parks',beach:'Beaches',proj:'Upcoming projects'},
busZoom:'Zoom in to see bus stops',
mSale:'Sale, €/m²',mRent:'Rent, €/m² a month',mYld:'Yield a year',mYoy:'Price over a year',
range:'Minimum and maximum',newR:'New builds',oldR:'Buildings over 25 years old',rentNew:'Rent, new builds',rentOld:'Rent, over 25 years old',
byCond:'Price by condition',condNote:'Median Vi.Estate asking price, €/m². Number of properties in brackets.',
cond:{reno:'Needs full renovation',cosm:'Needs cosmetic work',shell:'New build, unfinished',ready:'Ready to move in',renov:'Fully renovated',newfin:'New build, finished',uc:'New build, under construction'},
deals:'Actual sale prices',dealsBelt:{city:'Municipality of Thessaloniki',west:'western Thessaloniki',east:'eastern Thessaloniki'},dNew:'New builds',dOld:'Over 5 years old',
str:'Short lets',strCity:'Citywide, not for this district',adr:'Average nightly rate',occ:'Occupancy',yr:'Yearly revenue per listing',
pros:'Pros',cons:'Cons',dist:'Straight-line distances',dc:'To the centre',ds:'To the sea',da:'To the airport',dm:'Nearest metro',
infra:'Amenities in the district',i:{metro:'Metro stations',bus:'Bus stops',school:'Schools',kinder:'Kindergartens',uni:'University sites',clinic:'Hospitals and clinics',shop:'Supermarkets',park:'Parks, hectares'},
objs:'Properties in the district',noObj:'The agency has no properties here right now.',allAg:'All Vi.Estate properties',showOn:'Show on map',
calc:'Calculator',m2:'Area, m²',buy:'Purchase',rentM:'Monthly rent',
ak:{t:'Asking prices, rents and change',y:'Benchmarks for',g:'change',to:'vs',ck:'checked',m:'method and primary sources are described on the author’s map',cT:'Estimate by condition',no:'Needs renovation',reno:'Renovated',neu:'New build or full reconstruction',cN:'Calculated estimate: the district average adjusted for condition, not sales data',rm:'Rent, €/m² per month',ry:'Rent per year',est:'estimated from nearby districts',near:'change for the nearest zone',yT:'Yield, calculated',yN:'Annual rent against the average asking price, before tax and costs. Our calculation',vs:'Vi.Estate listings, sale',vr:'Vi.Estate listings, rent',av:'Average asking price',mid:'The map uses the middle of the rent range',avs:'average price'},offer:'Asking prices, not sale prices',zone:'Zone',wide:'No separate figure for this district; a wider zone is shown',upd:'updated',src:'Source',
addC:'Add to comparison',rmC:'Remove from comparison',cmp:'Compare',cmpT:'District comparison',cmpN:'Districts selected',cmpMax:'Up to 4 districts',close:'Close',back:'Back to districts',
prices:'Prices',tr:'Transport and distances',deal:'Deal',buyD:'Sale',rentD:'Rent',type:'Property type',
types:{flat:'Apartment',maisonette:'Maisonette',villa:'Villa',house:'House',studio:'Studio',loft:'Loft'},
state:'Condition',market:'Market',prim:'New',sec:'Resale',rooms:'Bedrooms from',found:'Properties',ask:'–',bnd:'Boundary',bs:{mun:'Municipality of Thessaloniki planning unit, Gazette 199/D/2024',part:'Based on planning units and communities; the line with the neighbouring district is approximate',elstat:'Community boundary, ELSTAT 2021',osm:'OpenStreetMap, no official boundary exists',approx:'Approximate, along streets; no official boundary exists',hand:'Edited manually'},mo:'/month',bd:'bed',fl:'floor',approx:'Location is approximate',open:'Open listing',thess:'Thessaloniki',halk:'Halkidiki',region:'Where',
price:'Price',noGeo:'without a map point',km:'km',perN:'€ a night',err:'Map data failed to load. Please refresh.',opened:'open since',photo:'Photo',approxB:'Boundaries: Municipality of Thessaloniki, ELSTAT 2021, OpenStreetMap. Districts without an official boundary are marked in their card.',less3:'No data: fewer than 3 properties',less:'under',more:'over'}};
var t=function(){return I[lang]};
var RAMP=['#fbebb0','#f9cf4a','#f0913a','#d8433b','#a4478f','#552a80'],NOD='#d3d7da';
var LC={metro:'#191919',bus:'#4f6f8f',school:'#c07a1d',uni:'#5a4a8a',clinic:'#b03a5b',mall:'#1f6f6b',park:'#4b8446',beach:'#c9a227',proj:'#1f4fa3',obj:'#b6a48e',city:'#7a3236',newb:'#b6a48e'};
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
var loc=function(){return{ru:'ru-RU',el:'el-GR',en:'en-GB'}[lang]};
var nf=function(n,d){return n==null||isNaN(n)?t().nd:Number(n).toLocaleString(lang==='en'?'en-GB':'el-GR',{minimumFractionDigits:d||0,maximumFractionDigits:d||0})};
var eur=function(n,d){return'€ '+nf(n,d)};
var sg=function(n){return n==null?t().nd:(n>0?'+':n<0?'−':'')+nf(Math.abs(n),1)+' %'};
var med=function(a){if(!a.length)return null;a=a.slice().sort(function(x,y){return x-y});var m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
var httpUrl=function(u){return /^https?:\/\//.test(u||'')?u:'#'};
var S={mode:H.get('mode')==='agency'?'agency':'city',d:H.get('d')||'',metric:'sale',fin:'avg',group:'',q:'',maxSale:0,maxRent:0,tags:[],near:[],cmp:[],
 layers:{obj:true,metro:true},ready:'',open:false,filt:false,deal:'',type:'',cond:'',market:'',maxP:0,rooms:0,region:'',sel:0,limit:30,m2:80};
var DB={},map,G={},dl={},dlab={},pins,poiG={},metroG,streets,canvas,popup;

function load(n){return fetch((C.dataUrl||'data/')+n+'.json?v='+new Date().toISOString().slice(0,13)).then(function(r){if(!r.ok)throw Error(n+' '+r.status);return r.json()})}
/* вшитая версия: берём свежие данные с хостинга, а если их нет или они старее, показываем вшитые */
function fresh(E){
 if(!C.remoteUrl)return Promise.resolve(E);
 var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},5000),one=function(n){return fetch(C.remoteUrl.replace(/\/*$/,'/')+n+'.json?v='+new Date().toISOString().slice(0,13),{signal:ctl.signal}).then(function(r){if(!r.ok)throw Error(n+' '+r.status);return r.json()})};
 return Promise.all(['districts','stats','listings'].map(one)).then(function(a){
  if(!Array.isArray(a[0])||!a[0].length||!a[0].every(function(d){return d.id&&d.ring&&d.label&&d.name&&d.text})||!a[1].districts||!a[1].ranges||!a[1].deals||!a[1].str||!Array.isArray(a[2].items)||!(a[2].updated>=E.listings.updated))return E;
  return{basemap:E.basemap,poi:E.poi,districts:a[0],stats:a[1],listings:a[2]}}).catch(function(){return E}).finally(function(){clearTimeout(tm)});
}
var get=window.VIMAP_DATA?fresh(window.VIMAP_DATA):Promise.all(['basemap','districts','stats','listings','poi'].map(load)).then(function(a){return{basemap:a[0],districts:a[1],stats:a[2],listings:a[3],poi:a[4]}});
get.then(function(d){DB=d;if(d.stats.asking&&d.stats.asking.source)CR=C.askCredit||'off';prep();if(!has('avg'))S.fin='deal';shell();init();if(C.cityFeed)fetch(C.cityFeed).then(function(r){return r.json()}).then(function(f){DB.city=normCity(f);S.layers.city=true;render()}).catch(function(){})})
 .catch(function(e){console.error(e);$('#app').innerHTML='<p class="err">'+esc(t().err)+'</p>'});

function normCity(f){return(f.items||[]).filter(function(o){return isFinite(o.lat)&&isFinite(o.lon)&&/^https?:/.test(o.url||'')}).map(function(o){o.city=true;return o})}
var FINC={shell:['reno','cosm','shell'],fin:['ready','renov','newfin']},PRIM=['shell','newfin','uc'];
function rdy(o){return o.cond==='uc'||o.cond==='shell'?'uc':o.cond||o.deal==='rent'||/^\d{4}$/.test(o.year||'')?'done':''}
function isReg(){return S.metric==='sale'&&S.fin==='deal'}
function ttl(){return isReg()?t().rd.m:t()[MK[S.metric]]}
function prep(){
 var st=DB.stats,loc=st.local||null;DB.by={};
 DB.listings.items.forEach(function(o){o.ppm=o.deal==='sale'&&o.price&&o.m2?o.price/o.m2:null;o.hal=!!(o.lat&&!o.d&&o.lat<40.36)});
 DB.districts.forEach(function(d){
  DB.by[d.id]=d;d.st=st.districts[d.id]||{};var s=d.st;
  var g=st.registry&&st.registry.items[s.reg];d.reg=g||null;d.f_deal={v:g?g.all[0]:null,n:g?g.all[1]:0};
  var w=loc&&loc.items[d.id];d.loc=w||null;d.yoy=null;var three=function(a){return a&&a[1]>=3?a[0]:null};d.sale=w?three(w.sale):null;d.rent=w?three(w.rent):null;d.yld=d.sale&&d.rent?d.rent*1200/d.sale:null;
  /* цены предложений по районам: отдельный источник, со сделками и объектами агентства не смешивается */
  var k=st.asking&&st.asking.items[d.id];d.ask=k||null;if(st.asking){d.sale=k?k.avg:null;d.rent=k?(k.rent[0]+k.rent[1])/2:null;d.yoy=k?k.yoy:null;d.yld=k?d.rent*1200/d.sale:null}
  d.rng=s.range&&st.ranges.items[s.range]||null;d.obj=DB.listings.items.filter(function(o){return o.d===d.id});
  d.cond={};d.obj.forEach(function(o){if(o.ppm&&o.cond)(d.cond[o.cond]=d.cond[o.cond]||[]).push(o.ppm)});
  ['shell','fin'].forEach(function(k){var a=[];FINC[k].forEach(function(c){a=a.concat(d.cond[c]||[])});d['f_'+k]=loc?{v:w&&w[k]?w[k][0]:null,n:w&&w[k]?w[k][1]:0}:{v:med(a),n:a.length}});
 });
}
function has(k){return DB.districts.some(function(d){return(k==='deal'?d.f_deal.v:d[k==='avg'?'sale':k])!=null})}
function saleVal(d){var k=S.fin;if(k==='avg')return d.sale;var f=d['f_'+k];return k==='deal'||f.n>=3?f.v:null}
function val(d){return S.metric==='sale'?saleVal(d):d[S.metric]}
function fmt(v,d){if(d&&d.ask&&S.metric==='rent')return askRent(d);return v==null?t().nd:S.metric==='sale'?eur(v):S.metric==='rent'?eur(v,1):S.metric==='yld'?nf(v,1)+' %':sg(v)}
var MK={sale:'mSale',rent:'mRent',yld:'mYld',yoy:'mYoy'};
function brk(){return BR[S.metric!=='sale'?(DB.stats.asking&&S.metric==='rent'?'askRent':S.metric):isReg()?'deal':S.fin==='avg'&&DB.stats.asking?'ask':'sale']}
var BR={deal:[1100,1300,1500,1700,1900],sale:[1500,1900,2300,2700,3100],rent:[7,8,9,10,11],yld:[3.6,4,4.4,4.8,5.4],yoy:[0,3,6,9,13],ask:[1400,1700,2100,2500,2900],askRent:[6.5,8,9.5,11,13]};
function color(v){if(v==null)return NOD;var b=brk(),i=0;while(i<5&&v>=b[i])i++;return RAMP[i]}
function match(d){
 if(S.group&&d.group!==S.group)return false;
 if(S.q){var q=norm(S.q);if(!LANGS.some(function(l){return norm(d.name[l]).indexOf(q)>=0}))return false}
 if(S.maxSale){var p=saleVal(d);if(p==null||p>S.maxSale)return false}
 if(S.maxRent&&(d.rent==null||d.rent>S.maxRent))return false;
 if(!S.tags.every(function(x){return d.tags.indexOf(x)>=0}))return false;
 return S.near.every(function(n){return n==='sea'?d.dist.sea!=null&&d.dist.sea<=1:n==='center'?d.dist.center<=3:n==='metro'?d.infra.metro>0||d.dist.metro[1]<=1:n==='school'?d.infra.school>=5:d.infra.uni>0});
}
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function mObj(o){
 return(!S.deal||o.deal===S.deal)&&(!S.type||o.type===S.type)&&(!S.cond||o.cond===S.cond)&&(!S.market||(S.market==='prim'?PRIM.indexOf(o.cond)>=0:!!o.cond&&PRIM.indexOf(o.cond)<0))
 &&(!S.maxP||(o.price>0&&o.price<=S.maxP))&&(!S.rooms||o.rooms>=S.rooms)&&(!S.region||(S.region==='halk')===o.hal)&&(!S.ready||rdy(o)===S.ready)&&(!S.group||!!o.d&&!!DB.by[o.d]&&DB.by[o.d].group===S.group);
}

/* каркас */
function shell(){
 $('#app').innerHTML='<div class="top"></div><div class="mapwrap"><div id="map"></div><div class="legend"></div><div class="layers"></div><div class="cmpwrap"></div></div><div class="side" tabindex="-1"></div><dialog></dialog>';
 $('#app').dataset.mode=S.mode;$('.mapwrap').addEventListener('click',onAct);$('.top').addEventListener('click',onAct);$('.side').addEventListener('click',onAct);$('dialog').addEventListener('click',function(e){if(e.target===this)this.close();else onAct(e)});
 $('.side').addEventListener('input',onInput);$('.layers').addEventListener('change',function(e){S.layers[e.target.value]=e.target.checked;drawPins();labels();drawPoi();if(e.target.value==='newb'||e.target.value==='obj')layersBox()});
}
function top(){
 document.documentElement.lang=lang;var ap=$('#app');if(ap.dataset.mode!==S.mode){ap.dataset.mode=S.mode;if(map)map.invalidateSize({animate:false,pan:false})}document.title='Vi.Estate: '+(S.mode==='city'?t().city:t().leadAg);
 $('.top').innerHTML='<div class="mode" role="group">'+['city','agency'].map(function(m){return'<button data-a="mode" data-v="'+m+'" aria-pressed="'+(S.mode===m)+'">'+t()[m]+'</button>'}).join('')+'</div><div class="end"><div class="lead">'+(S.mode==='city'?t().leadCity:t().leadAg)+'</div>'+(up?'':'<div class="lang" role="group">'+LANGS.map(function(l){return'<button data-a="lang" data-v="'+l+'" aria-pressed="'+(l===lang)+'">'+l.toUpperCase()+'</button>'}).join('')+'</div>')+'</div>';
}
function onAct(e){
 var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,v=b.dataset.v;
 if(a==='mode')setMode(v);
 else if(a==='lang'){lang=v;render()}
 else if(a==='kind'){if(S.mode==='city')S.deal=S.metric=v;else{S.deal=S.deal===v?'':v;S.metric=S.deal||'sale'}if(S.metric==='rent'&&S.ready==='uc')S.ready='';S.maxP=0;S.limit=30;render()}
 else if(a==='ready'){S.ready=S.ready===v?'':v;S.limit=30;render()}
 else if(a==='metric'){S.metric=S.metric===v?'sale':v;render()}
 else if(a==='fin'){S.fin=v;S.metric='sale';render()}
 else if(a==='group'){S.group=S.group===v?'':v;S.region='';S.limit=30;render();S.mode==='city'?fit():fitObj()}
 else if(a==='tag'||a==='near'){var k=a==='tag'?S.tags:S.near,i=k.indexOf(v);i<0?k.push(v):k.splice(i,1);render()}
 else if(a==='set'){S[b.dataset.k]=S[b.dataset.k]===v?'':v;if(b.dataset.k==='region')S.group='';S.limit=30;render();if(b.dataset.k==='region')fitObj()}
 else if(a==='reset'){S.q=S.type=S.cond=S.market='';if(S.mode==='city'){S.fin=has('avg')?'avg':'deal';if(S.metric!=='rent')S.metric='sale'}S.maxSale=S.maxRent=S.maxP=S.rooms=0;S.tags=[];S.near=[];render()}
 else if(a==='d')pick(v);
 else if(a==='back')pick('');
 else if(a==='cmp'){var j=S.cmp.indexOf(v);if(j>=0)S.cmp.splice(j,1);else if(S.cmp.length<4)S.cmp.push(v);side();cmpBar();paint()}
 else if(a==='cmpgo')cmpOpen();
 else if(a==='cmpx'){S.cmp=[];side();cmpBar();paint()}
 else if(a==='close')$('dialog').close();
 else if(a==='layers'){S.open=!S.open;layersBox()}
 else if(a==='more'){S.limit+=30;side(true)}
 else if(a==='allag'){S.region=S.group=S.deal=S.ready='';setMode('agency')}
 else if(a==='pin'){e.preventDefault();var o=DB.listings.items.find(function(x){return x.id===+v});if(o&&o.lat){map.setView([o.lat,o.lon],Math.max(map.getZoom(),15),{animate:false});openObj(o)}}
}
function onInput(e){
 var k=e.target.dataset.k;if(!k)return;
 if(k==='m2'){S.m2=Math.max(0,+e.target.value||0);$('#calc').innerHTML=calc(DB.by[S.d]);return}
 S[k]=k==='q'||e.target.tagName==='SELECT'&&k!=='rooms'?e.target.value:+e.target.value;
 if(e.target.type==='range'&&+e.target.value===+e.target.max)S[k]=0;
 S.limit=30;var o=$('#o_'+k);if(o)o.textContent=rangeTxt(k);$('details.f .n').textContent=extra()||'';
 $('#list').innerHTML=S.mode==='city'?listCity():listAg();drawPins();paint();hash();
}
function rangeTxt(k){var v=S[k];return v?eur(v,k==='maxRent'?1:0):t().any}
function setMode(m){S.mode=m;S.d='';S.limit=30;if(map)map.closePopup();render();m==='city'?fit():fitObj()}
function hash(){var h=new URLSearchParams();h.set('mode',S.mode);if(S.d)h.set('d',S.d);h.set('lang',lang);try{history.replaceState(null,'','#'+h)}catch(e){}}
function pick(id){S.d=DB.by[id]?id:'';if(S.d&&S.mode!=='city'){S.mode='city'}render();$('.side').scrollTop=0;if(S.d)map.fitBounds(dl[id].getBounds(),{padding:[40,40],maxZoom:15,animate:false});else fit()}

/* панель */
function range(k,label,max,step,min){var v=S[k]||max;return'<label class="w"><span class="lbl">'+label+': <b id="o_'+k+'">'+rangeTxt(k)+'</b></span><input type="range" data-k="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>'}
function chips(a,arr,names,on){return arr.map(function(k){return'<button class="chip" data-a="'+a+'" data-v="'+k+'" aria-pressed="'+on(k)+'">'+names[k]+'</button>'}).join('')}
function sel(k,label,opts){return'<label><span class="lbl">'+label+'</span><select data-k="'+k+'"><option value="">'+t().anyF+'</option>'+Object.keys(opts).map(function(o){return'<option value="'+o+'"'+(String(S[k])===o?' selected':'')+'>'+opts[o]+'</option>'}).join('')+'</select></label>'}
function side(keep){
 var s=$('.side'),y=s.scrollTop,fo=$('details.f');if(fo)S.filt=fo.open;
 s.innerHTML=S.mode==='agency'?agency():S.d?card(DB.by[S.d]):cityList();
 $$('img',s).forEach(function(i){i.addEventListener('error',function(){var f=i.closest('figure');var p=i.closest('.photo');f.remove();if(!$('figure',p))p.remove()})});
 if(keep!==false)s.scrollTop=y;
}
/* секция с подписью сверху */
function sec(cap,html,c){return'<div class="sec'+(c?' '+c:'')+'"><span class="cap">'+cap+'</span><div class="opts" role="group" aria-label="'+cap+'">'+html+'</div></div>'}
var REG=['centre','east','east-coast','north','west'];
function main3(){
 var T=t(),ag=S.mode==='agency',ty=ag?S.deal:S.metric,set=function(v,l){return'<button class="chip" data-a="set" data-k="region" data-v="'+v+'" aria-pressed="'+(S.region===v)+'">'+l+'</button>'};
 return'<div class="secs">'+sec(T.capT,chips('kind',['sale','rent'],{sale:T.buyD,rent:T.rentD},function(k){return ty===k}))
 +(ag?sec(T.capR,chips('ready',['done','uc'],T.rdy,function(k){return S.ready===k}).replace('data-v="uc"','data-v="uc"'+(ty==='rent'?' disabled title="'+T.noUc+'"':''))):'')
 +sec(T.capG,(ag?set('thess',T.thess):'')+chips('group',REG,T.groups,function(k){return S.group===k})+(ag?set('halk',T.halk):''),'reg')+'</div>';
}
/* сколько параметров выбрано внутри «Ещё» */
function extra(){return S.mode==='city'?(S.metric==='yld'||S.metric==='yoy'?1:0)+(S.metric==='sale'&&S.fin!==(has('avg')?'avg':'deal')?1:0)+(S.q?1:0)+(S.maxSale?1:0)+(S.maxRent?1:0)+S.tags.length+S.near.length:['type','cond','market','maxP','rooms'].filter(function(k){return S[k]}).length}
function moreHead(){return'<details class="f"'+(S.filt?' open':'')+'><summary>'+t().moreP+'<span class="n">'+(extra()||'')+'</span></summary><div>'}
function cityList(){
 var T=t(),src={avg:T.avg,deal:T.rd.s,shell:T.shell,fin:T.fin},ind=['yld','yoy'].filter(has);
 return main3()
 +moreHead()+(ind.length?sec(T.ind,chips('metric',ind,T,function(k){return S.metric===k}),'w'):'')
 +sec(T.srcP,chips('fin',['avg','deal','shell','fin'].filter(function(m){return m==='shell'||m==='fin'||has(m)}),src,function(k){return S.metric==='sale'&&S.fin===k}),'w')+'<label class="w"><span class="lbl">'+t().find+'</span><input type="search" data-k="q" value="'+esc(S.q)+'"></label>'
 +range('maxSale',t().maxSale+', '+t().pm,4000,100,900)+range('maxRent',t().maxRent+', '+t().pm,16,.5,5.5)
 +sec(T.purpose,chips('tag',Object.keys(T.tags),T.tags,function(k){return S.tags.indexOf(k)>=0}),'w')
 +sec(T.near,chips('near',Object.keys(T.nearO),T.nearO,function(k){return S.near.indexOf(k)>=0}),'w')
 +'<button class="link w" data-a="reset">'+t().reset+'</button></div></details><div id="list">'+listCity()+'</div>';
}
function listCity(){
 var a=DB.districts.filter(match).sort(function(x,y){var p=val(x),q=val(y);return p==null?q==null?0:1:q==null?-1:q-p}),mx=Math.max.apply(0,a.map(val).filter(function(v){return v!=null}).concat(1));
 return'<p class="cnt"><b>'+ttl()+'</b>'+t().shown+': '+a.length+' '+t().ofn+' '+DB.districts.length+'</p>'+(a.length?a.map(function(d){var v=val(d);return'<button class="row" data-a="d" data-v="'+d.id+'"><b>'+esc(d.name[lang])+'</b><span class="v'+(v==null?' nd':'')+'">'+fmt(v,d)+'</span><span class="bar"><i style="width:'+(v>0?v/mx*100:0)+'%;background:'+color(v)+'"></i></span></button>'}).join(''):'<p>'+t().none+'</p>')
 +(askOn()?askSrc():'')+'<p class="src">'+(askOn()?t().offer+'. '+(S.metric==='rent'?t().ak.mid+'. ':S.metric==='yld'?t().ak.yN+'. ':''):isReg()?regSrc()+' ':S.metric==='sale'&&S.fin!=='avg'?t().less3+'. '+t().condNote.replace(/\.[^.]*\.$/,'.')+' '+t().upd+' '+dt(DB.listings.updated)+'. ':t().offer+'. '+srcL()+' ')+t().approxB+'</p>';
}
function dt(s){var p=String(s).split('-');if(p.length<2)return esc(s);var d=new Date(Date.UTC(+p[0],+p[1]-1,+(p[2]||1)));return d.toLocaleDateString(loc(),p[2]?{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}:{month:'long',year:'numeric',timeZone:'UTC'}).replace(/\s*г\.$/,'')}
function regSrc(){var r=DB.stats.registry,R=t().rd;return r?R.note+'. '+t().src+': <a href="'+httpUrl(r.url)+'" target="_blank" rel="noopener">'+R.src+'</a>, '+dt(r.from)+' – '+dt(r.to)+'.':''}
function regRows(d){var g=d.reg,R=t().rd;if(!g)return'';var f=function(l,a){return a?tr(l,eur(a[0])+' ('+nf(a[1])+')'):''};return'<table>'+f(R.m.replace(/,.*/,''),g.all)+tr(R.mid,eur(g.mid[0])+'–'+nf(g.mid[1]))+f(R.fresh,g.new)+f(R.old,g.old)+'</table><p class="src">'+(d.st.regWide?R.wide+': '+esc(g.name)+'. ':'')+regSrc()+'</p>'}
function askOn(){return!!DB.stats.asking&&S.mode==='city'&&(S.metric!=='sale'||S.fin==='avg')}
function askUrl(){var a=DB.stats.asking;return httpUrl(a.url[lang]||a.url.en)}
/* подпись источника появляется, если он записан в stats.asking.source и включён в config.js */
var CR='off';
function askLink(){var n=esc(DB.stats.asking.source);return CR==='link'?'<a href="'+askUrl()+'" target="_blank" rel="noopener">'+n+'</a>':CR==='name'?n:''}
function askBy(p,q){var l=askLink();return l?p+t().src+': '+l+(q||''):''}
function askRent(d){var a=d.ask;return a?(a.est?'≈ ':'')+'€ '+a.rent.map(function(x){return nf(x,x%1?1:0)}).join('–'):t().nd}
function askSrc(){var my=function(x){return esc(String(x).split('-').reverse().join('.'))},a=DB.stats.asking,k=t().ak,l=askLink();return'<p class="by"><b>'+k.t+(l?': '+l:'')+'</b><span>'+k.y+' '+esc(a.year)+', '+k.g+' '+my(a.growth[1])+' '+k.to+' '+my(a.growth[0])+', '+k.ck+' '+dt(a.checked)+(l?'; '+k.m:'')+'.</span></p>'}
function srcL(){var l=DB.stats.local,k=l?Object.keys(l.sources):[];return t().src+': '+(k.length?k.map(function(x){return esc(x)+' ('+l.sources[x]+')'}).join(', '):'viestate.gr')+', '+dt(l?l.updated:DB.listings.updated)+'.'}
function km(n){return n==null?t().nd:nf(n,1)+' '+t().km}
function tr(a,b,c){return'<tr><td>'+a+'</td><td'+(c?' class="nd"':'')+'>'+b+'</td></tr>'}
function calc(d){var k=d.ask,K=t().ak,m=S.m2,b=t().buy+', ';if(k)return tr(b+K.avs,eur(k.avg*m))+tr(b+K.no.toLowerCase(),'≈ '+eur(k.no*m))+tr(b+K.reno.toLowerCase(),'≈ '+eur(k.reno*m))+tr(b+K.neu.toLowerCase(),'≈ '+eur(k.neu*m))+(d.f_deal.v?tr(b+t().rd.s.toLowerCase(),eur(d.f_deal.v*m)):'')+tr(t().rentM,(k.est?'≈ ':'')+eur(k.rent[0]*m)+'–'+nf(k.rent[1]*m))+tr(K.ry,(k.est?'≈ ':'')+eur(k.rent[0]*m*12)+'–'+nf(k.rent[1]*m*12));
 var p=d.sale||d.f_deal.v;return tr(t().buy+' ('+(d.sale?t().avg:t().rd.s).toLowerCase()+')',p?eur(p*S.m2):t().nd)+tr(t().rentM,d.rent?eur(d.rent*S.m2):t().nd)}
function condRows(d){return Object.keys(t().cond).filter(function(c){return c!=='uc'}).map(function(c){var a=DB.stats.local?d.loc&&d.loc.cond[c]:d.cond[c]&&[med(d.cond[c]),d.cond[c].length];return tr(t().cond[c],a?eur(a[0])+' ('+a[1]+')':t().nd,!a)}).join('')}
function card(d){
 var x=d.text[lang],T=t(),st=DB.stats,k=d.ask,K=T.ak,on=S.cmp.indexOf(d.id)>=0,de=d.st.belt&&st.deals.items[d.st.belt],rg=function(a,dg){return eur(a[0],dg)+'–'+nf(a[1],dg)};
 var ph=d.photos.length?'<div class="photo'+(d.photos.length>1?' two':'')+'"><div class="strip">'+d.photos.map(function(p){var f=encodeURIComponent(p[0]);return'<figure><img loading="lazy" alt="'+esc(d.name[lang])+'" src="'+(/^https?:/.test(p[0])?esc(p[0]):'https://commons.wikimedia.org/wiki/Special:FilePath/'+f+'?width=640')+'"><figcaption>'+T.photo+': '+(/^https?:/.test(p[0])?esc(p[1]):'<a href="https://commons.wikimedia.org/wiki/File:'+f+'" target="_blank" rel="noopener">'+esc(p[1])+'</a>, '+esc(p[2]))+'</figcaption></figure>'}).join('')+'</div></div>':'';
 return'<button class="back" data-a="back">'+T.back+'</button><div class="head"><div><h2>'+esc(d.name[lang])+'</h2><span class="loc">'+LANGS.filter(function(l){return l!==lang}).map(function(l){return esc(d.name[l])}).join(' · ')+'</span></div><button class="x" data-a="back" aria-label="'+T.close+'">×</button></div>'+ph
 +(k?'<div class="tag"><b>'+eur(k.avg)+'</b><span>'+T.avd+', <span style="white-space:nowrap">'+T.pm+'</span></span></div>':'')
 +'<p style="margin:0">'+esc(x.d)+'</p>'
 +(k?'<div class="box"><div class="nums"><div><b>'+askRent(d)+'</b><span>'+K.rm+'</span></div><div><b>'+(k.near?'≈ ':'')+sg(k.yoy)+'</b><span>'+T.mYoy+'</span></div><div><b>'+(d.f_deal.v?eur(d.f_deal.v):'–')+'</b><span>'+T.rd.m+'</span></div></div>'+askSrc()+'</div>'
  +(k.est||k.near?'<p class="src">≈ '+[k.est?K.rm.replace(/,.*/,'')+': '+K.est:'',k.near?K.near:''].filter(Boolean).join('; ')+'.</p>':'')
  +'<h3>'+K.cT+', '+T.pm+'</h3><table>'+tr(K.no,eur(k.no))+tr(K.reno,eur(k.reno))+tr(K.neu,eur(k.neu))+tr(K.yT,k.rent.map(function(x){return nf(x*1200/k.avg,1)}).join('–')+' %')+'</table><p class="src">'+K.cN+'. '+askBy('','. ')+K.yT+': '+K.yN.charAt(0).toLowerCase()+K.yN.slice(1)+'.</p>'
  +(d.reg?'<h3>'+T.deals+', '+T.pm+'</h3>'+regRows(d):'')
 :'<div class="box"><div class="nums" style="grid-template-columns:repeat(2,1fr)"><div><b>'+(d.f_deal.v?eur(d.f_deal.v):'–')+'</b><span>'+T.rd.m+'</span></div><div><b>'+(d.sale?eur(d.sale):'–')+'</b><span>'+T.avg+', '+T.pm+'</span></div><div><b>'+(d.rent?eur(d.rent,1):'–')+'</b><span>'+T.mRent+'</span></div><div><b>'+(d.yld?nf(d.yld,1)+' %':'–')+'</b><span>'+T.mYld+'</span></div></div></div>'
 +(d.reg?'<h3>'+T.deals+', '+T.pm+'</h3>'+regRows(d):'')
 +(d.yoy!=null?'<h3>'+T.avg+'</h3><table>'+tr(T.mSale,eur(d.sale))+tr(T.mYoy,sg(d.yoy))+'</table>':'')
 +(d.sale||d.rent?'<p class="src">'+T.offer+': n = '+(d.sale?d.loc.sale[1]:d.loc.rent[1])+'. '+srcL()+'</p>':''))
 +'<button class="btn alt" data-a="cmp" data-v="'+d.id+'"'+(!on&&S.cmp.length>3?' disabled title="'+T.cmpMax+'"':'')+'>'+(on?T.rmC:T.addC)+'</button>'
 +'<h3>'+T.byCond+(k?', Vi.Estate':'')+'</h3><table>'+(k&&d.loc?(d.loc.sale?tr(K.vs,eur(d.loc.sale[0])+' ('+d.loc.sale[1]+')'):'')+(d.loc.rent?tr(K.vr,eur(d.loc.rent[0],1)+' ('+d.loc.rent[1]+')'):''):'')+condRows(d)+'</table><p class="src">'+T.condNote+' '+srcL()+'</p>'
 +'<h3>'+T.range+', '+T.pm+'</h3><table>'+(d.rng?tr(T.newR,rg(d.rng.new))+tr(T.oldR,rg(d.rng.old))+tr(T.rentNew,rg(d.rng.rnew,1))+tr(T.rentOld,rg(d.rng.rold,1)):tr(T.range,T.nd,1))+'</table>'+(d.rng?'<p class="src">'+T.src+': <a href="'+httpUrl(st.ranges.url)+'" target="_blank" rel="noopener">'+esc(st.ranges.source)+'</a>, '+dt(st.ranges.period)+'.</p>':'')
 +(de||!d.reg?'<h3>'+T.deals+(d.reg?', REMAX':'')+', '+T.pm+'</h3><table>'+(de?tr(T.dNew,eur(de[0]))+tr(T.dOld,eur(de[1])):tr(T.deals,T.nd,1))+'</table>':'')+(de?'<p class="src">'+T.dealsBelt[d.st.belt]+'. '+T.src+': <a href="'+httpUrl(st.deals.url)+'" target="_blank" rel="noopener">'+esc(st.deals.source)+'</a>, '+esc(st.deals.period)+'.</p>':'')
 +'<h3>'+T.str+'</h3><table>'+tr(T.adr,eur(st.str.adr))+tr(T.occ,nf(st.str.occ,1)+' %')+tr(T.yr,eur(st.str.year))+'</table><p class="src">'+T.strCity+'. '+T.src+': <a href="'+httpUrl(st.str.url)+'" target="_blank" rel="noopener">'+esc(st.str.source)+'</a>, '+esc(st.str.period)+'.</p>'
 +'<h3>'+T.calc+'</h3><div class="box pad"><label><span class="lbl">'+T.m2+'</span><input type="number" min="10" max="1000" data-k="m2" value="'+S.m2+'"></label><table id="calc" style="margin-top:10px">'+calc(d)+'</table></div>'+(k&&(CR!=='off'||d.f_deal.v)?'<p class="src">'+(askBy('',d.f_deal.v?'; ':'.'))+(d.f_deal.v?T.rd.s+': '+T.rd.src+'.':'')+'</p>':'')
 +'<div class="pc" style="margin-top:20px"><div><strong>'+T.pros+'</strong>'+x.p.map(function(p){return'<p>'+esc(p)+'</p>'}).join('')+'</div><div><strong>'+T.cons+'</strong>'+x.c.map(function(p){return'<p>'+esc(p)+'</p>'}).join('')+'</div></div>'
 +'<h3>'+T.dist+'</h3><table>'+tr(T.dc,km(d.dist.center))+tr(T.ds,km(d.dist.sea))+tr(T.da,km(d.dist.air))+tr(T.dm+': '+esc(d.dist.metro[0]),km(d.dist.metro[1]))+'</table>'
 +(T.bs[d.border]?'<p class="src">'+T.bnd+': '+T.bs[d.border]+'.</p>':'')+'<h3>'+T.infra+'</h3><table>'+Object.keys(T.i).map(function(k){var v=d.infra[k];return v||k==='metro'?tr(T.i[k],nf(v,k==='park'?1:0)):tr(T.i[k],T.nd,1)}).join('')+'</table><p class="src">'+T.src+': OpenStreetMap, Overture Maps, '+dt('2026-12')+'.</p>'
 +'<h3>'+T.objs+': '+d.obj.length+'</h3>'+(d.obj.length?'<div class="cards">'+d.obj.map(obj).join('')+'</div>':'<p>'+T.noObj+'</p>')+'<button class="btn" data-a="allag">'+T.allAg+'</button>';
}
var LINK={ru:'/ru/nedvizhimost/',el:'/el/akinito/',en:'/en/propertyDetails/'};
function url(o){return o.city?httpUrl(o.url):(C.site||'https://www.viestate.gr')+LINK[lang]+(+o.id)}
function img(o,s){return o.city?(/^https:/.test(o.img||'')?o.img:''):o.img?'https://'+o.img.replace('/','.spitogatos.gr/')+(o.img.indexOf('im')===0?'.jpg':'_'+s+'.jpg'):''}
function bg(o,s){var u=img(o,s);return u?' style="background-image:url(&quot;'+esc(u)+'&quot;)"':''}
function price(o){return o.price?eur(o.price)+(o.deal==='rent'?' '+t().mo:''):'€ '+t().ask}
function sqm(o){return nf(o.m2)+' '+t().sq}
function meta(o){return[t().types[o.type],sqm(o),o.rooms?o.rooms+' '+t().bd:''].filter(Boolean).join(' · ')}
function obj(o,pop){var T=t(),c=function(l,v){return v?'<span><i>'+l+'</i>'+v+'</span>':''},p=pop===true;
 return'<a class="obj" href="'+url(o)+'" target="_blank" rel="noopener"><span class="im"'+bg(o,'900x675')+'><span class="ti"><b>'+(T.types[o.type]||'')+', '+sqm(o)+'</b><span class="loc">'+esc(o.area||'')+'</span></span></span><span class="pr">'+price(o)+'</span><span class="sp">'
 +c(T.ar,o.m2?sqm(o):'')+c(T.rs,+o.rooms)+c(T.bt,+o.baths)+(o.cond||p?'<span class="st">'+[T.cond[o.cond],p&&o.floor?T.fl+' '+esc(o.floor):'',p&&o.exact===false?T.approx:''].filter(Boolean).join('<br>')+'</span>':'')+'</span><span class="ft"><span class="go">'+T.dt+'</span>'
 +(p?'':o.lat?'<button class="loc" data-a="pin" data-v="'+o.id+'" title="'+T.showOn+'">'+T.mp+'</button>':'<span class="sub" style="font-size:11px;text-transform:none">'+T.noGeo+'</span>')+'</span></a>'}
function agency(){
 var T=t();
 return main3()
 +moreHead()+(S.deal==='rent'?range('maxP',T.maxPrice,2000,50,500):range('maxP',T.maxPrice,1200000,10000,80000))
 +sel('type',T.type,T.types)+sel('cond',T.state,T.cond)+sel('market',T.market,{prim:T.prim,sec:T.sec})+sel('rooms',T.rooms,{1:'1',2:'2',3:'3',4:'4'})
 +'<button class="link w" data-a="reset">'+T.reset+'</button></div></details><div id="list">'+listAg()+'</div>';
}
function listAg(){var a=DB.listings.items.filter(mObj),q=S.ready;S.ready='';var nr=DB.listings.items.filter(mObj).filter(function(o){return!rdy(o)}).length;S.ready=q;return'<p class="cnt"><b>'+t().allAg+'</b>'+t().found+': '+a.length+' '+t().ofn+' '+DB.listings.items.length+', '+t().upd+' '+dt(DB.listings.updated)+'</p>'+(S.ready&&nr?'<p class="src hint">'+t().noR+nr+'.</p>':'')+(a.length?'<div class="cards">'+a.slice(0,S.limit).map(obj).join('')+'</div>'+(a.length>S.limit?'<button class="btn alt" data-a="more">+'+Math.min(30,a.length-S.limit)+'</button>':''):'<p>'+t().none+'</p>')}

/* сравнение */
function cmpBar(){$('.cmpwrap').innerHTML=S.mode==='city'&&S.cmp.length?'<div class="cmpbar"><span>'+t().cmpN+': '+S.cmp.length+'</span><button class="go" data-a="cmpgo"'+(S.cmp.length<2?' disabled':'')+'>'+t().cmp+'</button><button class="cl" data-a="cmpx" aria-label="'+t().close+'">×</button></div>':''}
function cmpOpen(){
 var T=t(),D=S.cmp.map(function(i){return DB.by[i]}),g=function(l){return'<tr class="grp"><td colspan="'+(D.length+1)+'">'+l+'</td></tr>'};
 var r=function(l,f,s,best){var v=D.map(f),n=v.filter(function(x){return x!=null}),b=n.length>1&&best?Math[best].apply(0,n):null;return'<tr><td>'+l+'</td>'+v.map(function(x){return'<td class="'+(x==null?'nd':x===b?'best':'')+'">'+(x==null?T.nd:s(x))+'</td>'}).join('')+'</tr>'};
 var e0=function(v){return eur(v)},e1=function(v){return eur(v,1)},p=function(v){return nf(v,1)+' %'},n0=function(v){return nf(v)},fc=function(k){return function(d){return d['f_'+k].v}};
 $('dialog').innerHTML='<div class="cmp"><div class="head"><h2>'+T.cmpT+'</h2><button class="x" data-a="close" aria-label="'+T.close+'">×</button></div><div class="sc"><table><thead><tr><th></th>'+D.map(function(d){return'<th>'+esc(d.name[lang])+'</th>'}).join('')+'</tr></thead><tbody>'
 +g(T.prices+', '+T.pm)+r(T.rd.s,function(d){return d.f_deal.v},e0,'min')+r(T.avg,function(d){return d.sale},e0,'min')+r(T.shell,fc('shell'),e0,'min')+r(T.fin,fc('fin'),e0,'min')
 +r(T.newR,function(d){return d.rng?d.rng.new.map(n0).join('–'):null},function(x){return'€ '+x})+r(T.oldR,function(d){return d.rng?d.rng.old.map(n0).join('–'):null},function(x){return'€ '+x})
 +r(T.mRent,function(d){return d.ask?askRent(d):d.rent==null?null:e1(d.rent)},function(x){return x})+r(T.mYld,function(d){return d.yld},p,'max')+r(T.mYoy,function(d){return d.yoy},sg)
 +g(T.tr)+r(T.dc,function(d){return d.dist.center},km,'min')+r(T.ds,function(d){return d.dist.sea},km,'min')+r(T.da,function(d){return d.dist.air},km,'min')+r(T.dm,function(d){return d.dist.metro[1]},km,'min')
 +g(T.infra)+Object.keys(T.i).map(function(k){return r(T.i[k],function(d){return d.infra[k]||(k==='metro'?0:null)},k==='park'?function(v){return nf(v,1)}:n0,'max')}).join('')
 +r(T.objs,function(d){return d.obj.length},n0,'max')
 +'</tbody></table></div>'+(DB.stats.asking?askSrc():'')+'<p class="src">'+T.offer+'. '+T.rd.note+'. '+T.src+': '+T.rd.src+', VALUES / eMakedonia, viestate.gr. '+T.condNote+'</p></div>';
 $('dialog').showModal();
}

/* карта */
function dec(a){var o=[],y=0,x=0;for(var i=0;i<a.length;i+=2){y+=a[i];x+=a[i+1];o.push([y/1e5,x/1e5])}return o}
function init(){
 map=L.map('map',{zoomControl:false,minZoom:8,maxZoom:18,preferCanvas:true,zoomSnap:.5,maxBounds:[[39.6,22],[41.2,24.6]],attributionControl:true});
 map.attributionControl.setPrefix('');L.control.zoom({position:'bottomright'}).addTo(map);
 map.setView([40.6,22.95],11);
 [['base',150],['road',160],['tiles',170],['dist',400],['poi',450],['lab',610]].forEach(function(p){map.createPane(p[0]).style.zIndex=p[1]});
 map.getPane('base').style.pointerEvents=map.getPane('road').style.pointerEvents=map.getPane('lab').style.pointerEvents='none';
 canvas=L.canvas({pane:'base',padding:.3});var rc=L.canvas({pane:'road',padding:.3}),B=DB.basemap;
 var poly=function(k,c){L.polygon(B[k].map(dec).map(function(r){return[r]}),{renderer:canvas,interactive:false,stroke:false,fillColor:c,fillOpacity:1,smoothFactor:.7}).addTo(map)};
 var line=function(k,c){return L.polyline(B[k].map(dec),{renderer:rc,interactive:false,color:c,weight:1,smoothFactor:1.2})};
 poly('land','#f0ede6');poly('wood','#dfe7d6');poly('park','#d0e2c9');poly('beach','#f3e6bf');poly('lake','#96c2ff');
 streets={r5:line('r5','#fff'),r4:line('r4','#fff'),r3:line('r3','#fff'),r2:line('r2','#fff'),r1:line('r1','#f3d08f')};
 map.attributionControl.addAttribution(C.tilesAttribution||'&copy; OpenStreetMap');map.attributionControl.addAttribution('Overture Maps');
 if(C.tiles&&/^http/.test(location.protocol)){var ok=0,tl=L.tileLayer(C.tiles,{pane:'tiles',className:'tiles',maxZoom:19,detectRetina:false,referrerPolicy:'strict-origin-when-cross-origin'});tl.on('tileload',function(){if(!ok++){G.tiles=true;roads()}});var bad=0;tl.on('tileerror',function(){if(++bad>6&&!ok)map.removeLayer(tl)});tl.addTo(map)}
 DB.districts.slice().sort(function(a,b){return area(b)-area(a)}).forEach(function(d){
  var p=dl[d.id]=L.polygon(d.ring,{pane:'dist',renderer:L.svg({pane:'dist'}),weight:1.5,color:'#fff'});
  p.on('click',function(e){L.DomEvent.stop(e);pick(d.id)}).on('mouseover',function(){if(S.d!==d.id)p.setStyle({weight:3,color:'#191919'}).bringToFront()}).on('mouseout',paint);
  p.bindTooltip(function(){return'<b>'+esc(d.name[lang])+'</b><br>'+ttl()+': '+fmt(val(d),d)+(askOn()&&CR!=='off'?'<br><small>'+t().src+': '+esc(DB.stats.asking.source)+'</small>':'')},{sticky:true});
  dlab[d.id]=L.marker(d.label,{pane:'lab',interactive:false,keyboard:false});
 });
 pins=L.layerGroup().addTo(map);towns=L.layerGroup().addTo(map);
 map.on('zoomend',function(){roads();drawPins();labels();drawPoi()}).on('moveend',function(){if(S.layers.bus)drawPoi()});
 render();S.d&&S.mode==='city'?pick(S.d):S.mode==='city'?fit():fitObj();
 var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){map.invalidateSize()},120)});
}
function roads(){var z=map.getZoom(),W={r1:z<12?2:z<14?3.5:6,r2:z<12?1:z<14?2.5:5,r3:z<12?.7:z<14?2:4,r4:z<14?1.2:3.4,r5:z<15?1.1:2.6},M={r1:0,r2:10,r3:11,r4:12.5,r5:14};for(var k in streets){var on=!G.tiles&&z>=M[k];if(on){streets[k].setStyle({weight:W[k]});if(!map.hasLayer(streets[k]))streets[k].addTo(map)}else map.removeLayer(streets[k])}}
function fit(){var a=DB.districts.filter(match);if(!a.length)return;if(!S.group&&!S.q){a=a.filter(function(d){return['lagkadas','chalastra','mygdonia','kallithea','sindos-kalochori','chortiatis-asvestochori','peraia','neoi-epivates'].indexOf(d.id)<0});if($('#map').clientWidth<600)a=a.filter(function(d){return['thermi','panorama','efkarpia','pefka'].indexOf(d.id)<0})}
 var b=L.latLngBounds([]);var all=!S.group&&!S.q;a.forEach(function(d){all&&area(d)>.0012?b.extend(d.label):b.extend(dl[d.id].getBounds())});map.fitBounds(b,{padding:[16,16],animate:false})}
function fitObj(){var a=DB.listings.items.filter(function(o){return o.lat&&mObj(o)});if(a.length)map.fitBounds(L.latLngBounds(a.map(function(o){return[o.lat,o.lon]})),{paddingTopLeft:[40,40],paddingBottomRight:[40,56],maxZoom:15,animate:false})}
function paint(){
 DB.districts.forEach(function(d){var p=dl[d.id];if(S.mode!=='city'){map.removeLayer(p);return}if(!map.hasLayer(p))p.addTo(map);
  var m=match(d),s=S.d===d.id,c=S.cmp.indexOf(d.id)>=0;
  p.setStyle({fillColor:color(val(d)),fillOpacity:!m?.12:s?.4:.74,color:s||c?'#191919':'#fff',weight:s?3.5:c?2.5:1.5,opacity:m||s?1:.5,dashArray:c&&!s?'5 4':null});if(s||c)p.bringToFront()});
 labels();legend();
}
function labels(){
 if(!map)return;var z=map.getZoom(),box=(S.pinBox||[]).slice();
 DB.districts.slice().sort(function(a,b){return(b.id===S.d)-(a.id===S.d)||area(b)-area(a)}).forEach(function(d){
  var m=dlab[d.id],show=S.mode==='city'||z>=12;
  if(show){var p=map.latLngToLayerPoint(d.label),w=d.name[lang].length*7.4+8,h=20,r=[p.x-w/2,p.y-h/2,p.x+w/2,p.y+h/2];
   var free=[0,20,-20,34,-34].find(function(o){return!box.some(function(b){return r[0]<b[2]&&r[2]>b[0]&&r[1]+o<b[3]&&r[3]+o>b[1]})});
   if(free===undefined)show=false;else{r[1]+=free;r[3]+=free;box.push(r);m.setLatLng(map.layerPointToLatLng([p.x,p.y+free]))}}
  if(show){m.setIcon(L.divIcon({className:'dl'+(S.mode!=='city'||match(d)?'':' dim'),html:esc(d.name[lang]),iconSize:null}));if(!map.hasLayer(m))m.addTo(map)}else map.removeLayer(m)});
 towns.clearLayers();if(S.mode==='agency'&&z<12)TOWN.forEach(function(w){var p=map.latLngToLayerPoint(w),n=w[2][LANGS.indexOf(lang)],h=n.length*3.8+4,o=[0,20,-20,32].find(function(o){return!box.some(function(b){return p.x-h<b[2]&&p.x+h>b[0]&&p.y-9+o<b[3]&&p.y+9+o>b[1]})});
  if(o===undefined)return;box.push([p.x-h,p.y-9+o,p.x+h,p.y+9+o]);L.marker(map.layerPointToLatLng([p.x,p.y+o]),{pane:'lab',interactive:false,keyboard:false,icon:L.divIcon({className:'dl',html:n,iconSize:null})}).addTo(towns)});
}
var TOWN=[[40.638,22.944,['Салоники','Θεσσαλονίκη','Thessaloniki']],[40.75,23.066,['Лангадас','Λαγκαδάς','Lagkadas']],[40.503,22.928,['Перея','Περαία','Peraia']],[40.427,22.929,['Эпаноми','Επανομή','Epanomi']],[40.312,23.063,['Неа Калликратия','Νέα Καλλικράτεια','Nea Kallikrateia']],[40.24,23.285,['Неа Муданья','Νέα Μουδανιά','Nea Moudania']],[40.378,23.442,['Полигирос','Πολύγυρος','Polygyros']],[40.223,23.669,['Никити','Νικήτη','Nikiti']],[40.048,23.415,['Кассандрия','Κασσάνδρεια','Kassandreia']],[39.988,23.612,['Пефкохори','Πευκοχώρι','Pefkochori']]],towns;
function area(d){if(d._a)return d._a;var b=L.latLngBounds(d.ring);return d._a=(b.getNorth()-b.getSouth())*(b.getEast()-b.getWest())}
function askAttr(){if(!DB.stats.asking||CR==='off')return;var h=t().avg+': '+askLink();if(G.attr===h)return;if(G.attr)map.attributionControl.removeAttribution(G.attr);map.attributionControl.addAttribution(G.attr=h)}
function legend(){
 askAttr();
 var l=$('.legend');if(S.mode!=='city'){l.innerHTML='<div><i style="background:#b6a48e"></i>'+t().buyD+'</div><div><i class="o"></i>'+t().rentD+'</div>';return}
 var b=brk(),u=S.metric==='sale'||S.metric==='rent'?'':' %',T=t(),f=function(n){return nf(n,n%1?1:0)};
 l.innerHTML='<b>'+T[MK[S.metric]]+(S.metric==='sale'?', '+(isReg()?T.rd.s:T[S.fin]).toLowerCase():'')+'</b>'+RAMP.map(function(c,i){return'<div><i style="background:'+c+'"></i>'+(i?i<5?f(b[i-1])+'–'+f(b[i])+u:T.more+' '+f(b[4])+u:T.less+' '+f(b[0])+u)+'</div>'}).join('')+(DB.districts.some(function(d){return val(d)==null})?'<div><i style="background:'+NOD+'"></i>'+T.nd+'</div>':'')+(askOn()&&CR!=='off'?'<p>'+T.src+': '+askLink()+', '+esc(DB.stats.asking.year)+'</p>':'');
}
function layersBox(){
 var el=$('.layers');if(S.mode!=='city'){el.style.display='none';return}el.style.display='';
 var ks=Object.keys(t().L).filter(function(k){return k!=='city'||DB.city});
 el.innerHTML='<button data-a="layers" aria-expanded="'+S.open+'">'+t().layers+'</button>'+(S.open?ks.map(function(k){return'<label><input type="checkbox" value="'+k+'"'+(S.layers[k]?' checked':'')+'><span class="d" style="background:'+LC[k]+'"></span>'+t().L[k]+'</label>'}).join('')+(S.layers.bus&&map&&map.getZoom()<14?'<label class="sub">'+t().busZoom+'</label>':''):'');
}
/* объекты с группировкой по экранной сетке */
function drawPins(){
 pins.clearLayers();S.pinBox=[];var ag=S.mode==='agency',a=[];
 if(ag)a=DB.listings.items.filter(function(o){return o.lat&&mObj(o)});
 else{var nb=S.layers.newb,f=function(o){return o.lat&&(o.city||o.d)&&(!nb||PRIM.indexOf(o.cond)>=0)&&(S.metric!=='sale'&&S.metric!=='rent'||!o.deal||o.deal===S.metric)};if(S.layers.obj||nb)a=DB.listings.items.filter(f);if(DB.city&&S.layers.city)a=a.concat(DB.city.filter(f))}
 var z=map.getZoom(),R=ag?52:46,cl=[];
 a.forEach(function(o){var p=map.project([o.lat,o.lon],z),c=cl.find(function(c){return c.city===!!o.city&&Math.abs(c.x-p.x)<R&&Math.abs(c.y-p.y)<R*.7});if(c){c.o.push(o)}else cl.push({x:p.x,y:p.y,o:[o],city:!!o.city})});
 cl.forEach(function(c){
  var n=c.o.length,o=c.o[0],la=c.o.reduce(function(s,x){return s+x.lat},0)/n,lo=c.o.reduce(function(s,x){return s+x.lon},0)/n;
  var lp=map.latLngToLayerPoint([la,lo]),hw=n>1?19:30;S.pinBox.push([lp.x-hw,lp.y-13,lp.x+hw,lp.y+13]);
  var h=n>1?n:o.price?'€ '+(o.deal==='rent'?nf(o.price):o.price>=1e6?nf(o.price/1e6,2)+'M':nf(o.price/1e3)+'k'):'€ –';
  var m=L.marker([la,lo],{title:n>1?t().found+': '+n:price(o)+', '+meta(o),icon:L.divIcon({className:'pin'+(n>1?' c':'')+(ag?'':' sm')+(o.city?' city':'')+(n===1&&o.deal==='rent'&&ag?' r':''),html:String(h),iconSize:null}),zIndexOffset:1000}).addTo(pins);
  m.on('click',function(){if(n===1)return openObj(o);var b=L.latLngBounds(c.o.map(function(x){return[x.lat,x.lon]}));if(z<17&&b.getNorthEast().distanceTo(b.getSouthWest())>25)map.fitBounds(b,{padding:[70,70],maxZoom:17,animate:false});else openMany(c.o,[la,lo])});
 });
}
function openObj(o){L.popup({offset:[0,-8],maxWidth:270}).setLatLng([o.lat,o.lon]).setContent(obj(o,true)).openOn(map)}
function openMany(a,ll){L.popup({maxWidth:270,maxHeight:260,className:'many'}).setLatLng(ll).setContent('<div class="pop"><b>'+t().found+': '+a.length+'</b>'+a.map(function(o){return'<p><a href="'+url(o)+'" target="_blank" rel="noopener"><b>'+price(o)+'</b></a><br>'+meta(o)+'</p>'}).join('')+'</div>').openOn(map)}
var ML=[['Νέος Σιδηροδρομικός Σταθμός','Δημοκρατίας','Βενιζέλου','Αγίας Σοφίας','Σιντριβάνι','Πανεπιστήμιο','Παπάφη','Ευκλείδης','Φλέμινγκ','Ανάληψη','25ης Μαρτίου','Βούλγαρη','Νέα Ελβετία'],['25ης Μαρτίου','Νομαρχία','Καλαμαριά','Αρετσού','Νέα Κρήνη','Μίκρα']];
function drawPoi(){
 for(var k in poiG){map.removeLayer(poiG[k])}poiG={};if(S.mode!=='city')return;var z=map.getZoom();
 ['park','school','uni','clinic','mall','beach','proj','bus','metro'].forEach(function(k){
  if(!S.layers[k])return;var g=poiG[k]=L.layerGroup().addTo(map),P=DB.poi[k];
  if(k==='metro'){var by={};P.forEach(function(p){by[p[2]]=p});[['#fff',3],['#191919',0]].forEach(function(c){ML.forEach(function(l){L.polyline(l.filter(function(n){return by[n]}).map(function(n){return[by[n][0],by[n][1]]}),{pane:'poi',renderer:L.svg({pane:'poi'}),color:c[0],weight:(z<13?2.5:4)+c[1],interactive:false}).addTo(g)})});
   if(z>=12)P.forEach(function(p){L.marker([p[0],p[1]],{icon:L.divIcon({className:'mt',iconSize:[14,14]}),keyboard:false}).bindTooltip('<b>'+esc(p[2])+'</b><br>'+t().L.metro+', '+t().opened+' '+p[3]).addTo(g)});return}
  if(k==='bus'){if(z<14)return;var b=map.getBounds().pad(.1);P=P.filter(function(p){return b.contains([p[0],p[1]])})}
  P.forEach(function(p){var nm=typeof p[2]==='object'?p[2][lang]:p[2],x=p[3]&&p[3][lang]||'';
   L.circleMarker([p[0],p[1]],{pane:'poi',renderer:L.svg({pane:'poi'}),radius:k==='bus'?4:k==='proj'?9:z<12?4:6,color:'#fff',weight:k==='bus'?1:1.5,fillColor:LC[k],fillOpacity:1}).bindTooltip('<b>'+esc(nm||t().L[k])+'</b><br>'+(x?esc(x):t().L[k])).addTo(g)});
 });
 layersBox();
}
function render(){top();side();layersBox();drawPins();paint();drawPoi();cmpBar();hash()}
window.VIMAP={state:S,get map(){return map},pick:pick,setMode:setMode,get db(){return DB}};
})();
