/* Vi.Estate: интерактивная карта Салоник. Без сборки и зависимостей, кроме Leaflet 1.9.4. */
(function(){
'use strict';
var C=window.VIMAP_CONFIG||{},LANGS=['ru','el','en'];
/* карта внутри страницы сайта: язык и ссылка на район берутся из адреса этой страницы */
var HOST=location,up='';try{if(parent!==window&&parent.location.href){up=(parent.location.pathname.match(/^\/(ru|el|en)(\/|$)/)||[])[1]||'';HOST=parent.location;parent.addEventListener('hashchange',function(){if(/[#&](mode|d|o)=/.test(HOST.hash))HOST.reload()})}}catch(e){}
var Q=new URLSearchParams(location.search),H=new URLSearchParams((HOST.hash.length>1?HOST:location).hash.slice(1));
var lang=[H.get('lang'),Q.get('lang'),up,C.defaultLang,'el'].find(function(l){return LANGS.indexOf(l)>=0});
var I={
ru:{addOne:'Добавьте ещё район',bestN:'Точкой отмечено лучшее значение в строке. ',totalD:'Районов',tapD:'Нажмите на район на карте или в списке',tb:{o:'Обзор',p:'Цены',n:'Рядом',a:'Объекты'},share:'Поделиться',copied:'Ссылка скопирована',open:'Открыть объявление',call:'Позвонить',about:'О районе',backL:'К списку объектов',flr:'Этаж',yb:'Год постройки',stt:'Состояние',
sorts:{'':'По умолчанию',pa:'Сначала дешевле',pd:'Сначала дороже',md:'Сначала просторнее'},sortS:{'':'По умолчанию',pa:'Дешевле',pd:'Дороже',md:'Просторнее'},sort:'Порядок',here:'В одной точке',objsV:'Объекты Vi.Estate в районе',objsB:'Объекты Vi.Estate до ',objsM:'Показать эти объекты на карте',drop:'Убрать условие',req:'Не нашли подходящее? Оставьте заявку',isNew:'Новое',cut:'Цена снижена',retry:'Повторить',sqmT:'Метров на ',
capT:'Тип',capR:'Готовность',capG:'Регион',rdy:{done:'Готовые',uc:'Строится'},noUc:'Строящееся жильё в аренду не сдают',moreP:'Ещё параметры',ind:'Другой показатель',srcP:'Какую цену показывать',noR:'Готовность не указана на сайте у объектов: ',pm:'€/м²',ar:'Площадь',rs:'Спальни',bt:'Ванные',ppmO:'Цена за м²',dt:'Детали',sq:'м²',mp:'На карте',avd:'Средняя цена предложений в районе',city:'Салоники',agency:'Vi.Estate',leadCity:'Районы города: цены и инфраструктура',leadAg:'Объекты агентства Vi.Estate на карте',
yld:'Доходность',yoy:'Рост цены за год',avg:'Предложения',rd:{s:'Сделки',m:'Сделки, €/м²',mid:'Половина сделок в пределах',old:'Дома старше 25 лет',fresh:'Дома до 10 лет',note:'Медиана по квартирам. В скобках число сделок. Цена взята из договоров и может быть ниже фактической',wide:'Отдельных данных по району мало или нет, показана зона',src:'Министерство финансов Греции, реестр сделок'},shell:'Под отделку',fin:'С отделкой',
groups:{centre:'Центр',east:'Восток','east-coast':'Восточное побережье',north:'Север',west:'Запад'},find:'Найти район',findP:'Например, Тумба',reset:'Сбросить фильтры',
maxSale:'Цена продажи за м² до',maxRent:'Аренда за м² до',capB:'Мой бюджет',capBm:'Мой бюджет в месяц',budP:'Введите сумму',budL:'Сумма от {n}',budC:'Очистить бюджет',budT:'Сколько метров на ',budH:'На {b} здесь выходит примерно {m}',budN:'Площадь примерная: сумма делится на цену за м² в районе',perM:'за м²',maxPrice:'Цена до',any:'Любая',anyF:'Не важно',purpose:'Для чего',
tags:{live:'Жить самому',family:'Семья с детьми',students:'Студенты',invest:'Инвестиции',long:'Долгая аренда',short:'Посуточно'},
near:'Рядом',nearO:{sea:'Море до 1 км',center:'Центр до 3 км',metro:'Метро до 1 км',school:'5+ школ',uni:'Университет'},
shown:'Подходит районов',ofn:'из',none:'Ничего не нашлось. Уберите часть фильтров.',nd:'Нет данных',

mSale:'Продажа, €/м²',mRent:'Аренда, €/м² в мес.',mYld:'Доходность в год',mYoy:'Рост цены за год',
range:'Минимум и максимум',newR:'Новостройки',oldR:'Дома старше 25 лет',rentNew:'Аренда, новостройки',rentOld:'Аренда, дома старше 25 лет',
byCond:'Цена по состоянию',condNote:'Медиана цен предложений Vi.Estate, €/м². В скобках число объектов.',
cond:{reno:'Под капитальный ремонт',cosm:'Под косметический ремонт',shell:'Новостройка без отделки',ready:'Готово к заселению',renov:'После полного ремонта',newfin:'Новостройка с отделкой',uc:'Новостройка, строится'},
deals:'Цены реальных сделок',dealsBelt:{city:'муниципалитет Салоники',west:'запад города',east:'восток города'},dNew:'Новые дома',dOld:'Дома старше 5 лет',
str:'Посуточная аренда',strCity:'По городу в целом, не по району',adr:'Средняя цена за ночь',occ:'Загрузка',yr:'Доход в год на объект',
pros:'Плюсы',cons:'Минусы',dist:'Расстояния по прямой',dc:'До центра',ds:'До моря',da:'До аэропорта',dm:'Ближайшее метро',dmS:'До метро',
infra:'Инфраструктура в районе',i:{metro:'Станции метро',bus:'Остановки автобусов',school:'Школы',kinder:'Детские сады',uni:'Вузы и кампусы',clinic:'Больницы и клиники',shop:'Супермаркеты',park:'Парки, га'},
objs:'Объекты в районе',noObj:'Сейчас у агентства нет объектов в этом районе.',hideL:'Свернуть легенду',showL:'Показать легенду',hideP:'Свернуть панель',showP:'Открыть панель',allAg:'Все объекты Vi.Estate',agT:'Объекты Vi.Estate',showOn:'Показать на карте',
calc:'Калькулятор',m2:'Площадь, м²',buy:'Покупка',rentM:'Аренда в месяц',
ak:{t:'Цены предложений, аренда и рост',y:'Ориентиры на',g:'рост',to:'к',ck:'сверено',m:'методика и первоисточники описаны на карте автора',cT:'Оценка по состоянию',no:'Нужен ремонт',reno:'С ремонтом',neu:'Новостройка или полная реконструкция',cN:'Расчётная оценка: средняя цена района с поправкой на состояние, не данные о продажах',rm:'Аренда, €/м² в мес.',ry:'Аренда в год',est:'оценка по соседним районам',near:'рост по соседней зоне',yT:'Доходность, расчёт',yN:'Аренда за год к средней цене предложений, до налогов и расходов. Наш расчёт',vs:'Объекты Vi.Estate, продажа',vr:'Объекты Vi.Estate, аренда',mid:'На карте аренда показана по середине диапазона',avs:'средняя цена'},offer:'Цены предложений, не сделок',upd:'обновлено',src:'Источник',
addC:'Добавить к сравнению',rmC:'Убрать из сравнения',cmp:'Сравнить',cmpT:'Сравнение районов',cmpN:'Выбрано районов',cmpMax:'Можно сравнить до 4 районов',close:'Закрыть',back:'К списку районов',
prices:'Цены',tr:'Транспорт и расстояния',buyD:'Продажа',rentD:'Аренда',type:'Тип жилья',
types:{flat:'Квартира',maisonette:'Мезонет',villa:'Вилла',house:'Дом',studio:'Студия',loft:'Лофт',land:'Участок',shop:'Магазин',office:'Офис',building:'Здание',storage:'Склад',parking:'Парковка',business:'Коммерческая недвижимость'},
state:'Состояние',market:'Рынок',prim:'Первичный',sec:'Вторичный',rooms:'Спальни от',found:'Объектов',ask:'–',bnd:'Граница',bs:{mun:'Градостроительная единица мэрии Салоник, ФЕК 199/Δ/2024, на карте слегка сглажена',part:'По градостроительным единицам мэрии и общинам, линия с соседним районом приблизительная',elstat:'По общине, ELSTAT 2021, на карте слегка сглажена',osm:'OpenStreetMap, официальной границы нет',approx:'Приблизительно по улицам, официальной границы нет',hand:'Изменена вручную'},mo:'/мес.',bd:['спальня','спальни','спален'],approx:'Место показано примерно',thess:'Салоники',halk:'Халкидики',
noGeo:'без точки на карте',km:'км',err:'Не удалось загрузить данные карты. Обновите страницу.',photo:'Фото',approxB:'Границы: мэрия Салоник, ELSTAT 2021, OpenStreetMap. У районов без официальной границы это указано в карточке.',less3:'Нет данных: меньше 3 объектов',less:'меньше',more:'больше'},
el:{addOne:'Προσθέστε άλλη μία',bestN:'Η κουκκίδα δείχνει την καλύτερη τιμή της γραμμής. ',totalD:'Περιοχές',tapD:'Επιλέξτε περιοχή στον χάρτη ή στη λίστα',tb:{o:'Σύνοψη',p:'Τιμές',n:'Κοντά',a:'Ακίνητα'},share:'Κοινοποίηση',copied:'Ο σύνδεσμος αντιγράφηκε',open:'Δείτε την αγγελία',call:'Κλήση',about:'Η περιοχή',backL:'Στη λίστα ακινήτων',flr:'Όροφος',yb:'Έτος κατασκευής',stt:'Κατάσταση',
sorts:{'':'Προεπιλογή',pa:'Φθηνότερα πρώτα',pd:'Ακριβότερα πρώτα',md:'Μεγαλύτερα πρώτα'},sortS:{'':'Προεπιλογή',pa:'Φθηνότερα',pd:'Ακριβότερα',md:'Μεγαλύτερα'},sort:'Ταξινόμηση',here:'Στο ίδιο σημείο',objsV:'Ακίνητα Vi.Estate στην περιοχή',objsB:'Ακίνητα Vi.Estate έως ',objsM:'Δείτε αυτά τα ακίνητα στον χάρτη',drop:'Αφαίρεση φίλτρου',req:'Δεν βρήκατε αυτό που ψάχνετε; Στείλτε μας τη ζήτησή σας',isNew:'Νέο',cut:'Μείωση τιμής',retry:'Δοκιμάστε ξανά',sqmT:'Τ.μ. με ',
capT:'Τύπος',capR:'Στάδιο κατασκευής',capG:'Περιοχή',rdy:{done:'Έτοιμα',uc:'Υπό κατασκευή'},noUc:'Τα ακίνητα υπό κατασκευή δεν ενοικιάζονται',moreP:'Περισσότερα κριτήρια',ind:'Άλλος δείκτης',srcP:'Ποια τιμή να εμφανίζεται',noR:'Ακίνητα χωρίς δηλωμένη κατάσταση στον ιστότοπο: ',pm:'€/τ.μ.',ar:'Εμβαδόν',rs:'Υπνοδωμάτια',bt:'Μπάνια',ppmO:'Τιμή ανά τ.μ.',dt:'Λεπτομέρειες',sq:'τ.μ.',mp:'Στον χάρτη',avd:'Μέση ζητούμενη τιμή στην περιοχή',city:'Θεσσαλονίκη',agency:'Vi.Estate',leadCity:'Περιοχές της πόλης: τιμές και υποδομές',leadAg:'Τα ακίνητα της Vi.Estate στον χάρτη',
yld:'Απόδοση',yoy:'Ετήσια μεταβολή τιμής',avg:'Ζητούμενες',rd:{s:'Συναλλαγές',m:'Συναλλαγές, €/τ.μ.',mid:'Εύρος για τις μισές συναλλαγές',old:'Κτίρια άνω των 25 ετών',fresh:'Κτίρια έως 10 ετών',note:'Διάμεση τιμή διαμερισμάτων. Σε παρένθεση το πλήθος συναλλαγών. Η τιμή προέρχεται από τα συμβόλαια και μπορεί να είναι χαμηλότερη από την πραγματική',wide:'Δεν υπάρχουν αρκετά στοιχεία μόνο για την περιοχή, εμφανίζεται η ζώνη',src:'Υπουργείο Οικονομικών, Μητρώο Αξιών Μεταβιβάσεων Ακινήτων'},shell:'Ημιτελή',fin:'Έτοιμα',
groups:{centre:'Κέντρο',east:'Ανατολικά','east-coast':'Θερμαϊκός',north:'Βόρεια',west:'Δυτικά'},find:'Βρείτε περιοχή',findP:'π.χ. Τούμπα',reset:'Καθαρισμός φίλτρων',
maxSale:'Τιμή πώλησης ανά τ.μ. έως',maxRent:'Ενοίκιο ανά τ.μ. έως',capB:'Ο προϋπολογισμός μου',capBm:'Ο μηνιαίος προϋπολογισμός μου',budP:'Γράψτε ένα ποσό',budL:'Ελάχιστο ποσό: {n}',budC:'Καθαρισμός ποσού',budT:'Πόσα τ.μ. με ',budH:'Με {b} βρίσκετε εδώ περίπου {m}',budN:'Το εμβαδόν είναι ενδεικτικό: το ποσό διά την τιμή ανά τ.μ. της περιοχής',perM:'ανά τ.μ.',maxPrice:'Τιμή έως',any:'Χωρίς όριο',anyF:'Όλα',purpose:'Σκοπός',
tags:{live:'Ιδιοκατοίκηση',family:'Οικογένεια',students:'Φοιτητές',invest:'Επένδυση',long:'Μακροχρόνια',short:'Βραχυχρόνια'},
near:'Κοντά σε',nearO:{sea:'Θάλασσα έως 1 χλμ.',center:'Κέντρο έως 3 χλμ.',metro:'Μετρό έως 1 χλμ.',school:'5+ σχολεία',uni:'Πανεπιστήμιο'},
shown:'Περιοχές που ταιριάζουν',ofn:'από',none:'Δεν βρέθηκαν αποτελέσματα. Δοκιμάστε με λιγότερα φίλτρα.',nd:'Δεν υπάρχουν στοιχεία',

mSale:'Πώληση, €/τ.μ.',mRent:'Ενοίκιο, €/τ.μ. τον μήνα',mYld:'Ετήσια απόδοση',mYoy:'Ετήσια μεταβολή τιμής',
range:'Ελάχιστη και μέγιστη',newR:'Νεόδμητα',oldR:'Κτίρια άνω των 25 ετών',rentNew:'Ενοίκιο, νεόδμητα',rentOld:'Ενοίκιο, κτίρια άνω των 25 ετών',
byCond:'Τιμή ανά κατάσταση',condNote:'Διάμεση ζητούμενη τιμή ακινήτων Vi.Estate, €/τ.μ. Σε παρένθεση το πλήθος.',
cond:{reno:'Χρήζει πλήρους ανακαίνισης',cosm:'Χρήζει μικρών επισκευών',shell:'Νεόδμητο ημιτελές',ready:'Έτοιμο προς κατοίκηση',renov:'Πλήρως ανακαινισμένο',newfin:'Νεόδμητο έτοιμο',uc:'Νεόδμητο υπό κατασκευή'},
deals:'Τιμές πραγματικών συναλλαγών',dealsBelt:{city:'Δήμος Θεσσαλονίκης',west:'δυτική Θεσσαλονίκη',east:'ανατολική Θεσσαλονίκη'},dNew:'Νεόδμητα',dOld:'Κτίρια άνω των 5 ετών',
str:'Βραχυχρόνια μίσθωση',strCity:'Για όλη την πόλη, όχι για την περιοχή',adr:'Μέση τιμή διανυκτέρευσης',occ:'Πληρότητα',yr:'Ετήσιο έσοδο ανά ακίνητο',
pros:'Πλεονεκτήματα',cons:'Μειονεκτήματα',dist:'Αποστάσεις σε ευθεία',dc:'Από το κέντρο',ds:'Από τη θάλασσα',da:'Από το αεροδρόμιο',dm:'Κοντινότερο μετρό',dmS:'Από το μετρό',
infra:'Υποδομές στην περιοχή',i:{metro:'Σταθμοί μετρό',bus:'Στάσεις λεωφορείων',school:'Σχολεία',kinder:'Νηπιαγωγεία',uni:'Πανεπιστημιακές μονάδες',clinic:'Νοσοκομεία και κλινικές',shop:'Σούπερ μάρκετ',park:'Πάρκα, εκτάρια'},
objs:'Ακίνητα στην περιοχή',noObj:'Το γραφείο δεν έχει τώρα ακίνητα σε αυτή την περιοχή.',hideL:'Απόκρυψη υπομνήματος',showL:'Εμφάνιση υπομνήματος',hideP:'Απόκρυψη πίνακα',showP:'Εμφάνιση πίνακα',allAg:'Όλα τα ακίνητα Vi.Estate',agT:'Ακίνητα Vi.Estate',showOn:'Προβολή στον χάρτη',
calc:'Υπολογισμός',m2:'Εμβαδόν, τ.μ.',buy:'Αγορά',rentM:'Ενοίκιο ανά μήνα',
ak:{t:'Ζητούμενες τιμές, ενοίκια και μεταβολή',y:'Ενδεικτικές τιμές',g:'μεταβολή',to:'έναντι',ck:'έλεγχος',m:'η μέθοδος και οι αρχικές πηγές αναφέρονται στον χάρτη της δημιουργού',cT:'Εκτίμηση ανά κατάσταση',no:'Χρήζει ανακαίνισης',reno:'Ανακαινισμένο',neu:'Νεόδμητο ή πλήρης ανακατασκευή',cN:'Υπολογιστική εκτίμηση: μέση τιμή της περιοχής προσαρμοσμένη στην κατάσταση, όχι στοιχεία πωλήσεων',rm:'Ενοίκιο, €/τ.μ. τον μήνα',ry:'Ενοίκιο ανά έτος',est:'εκτίμηση από γειτονικές περιοχές',near:'μεταβολή γειτονικής ζώνης',yT:'Απόδοση, υπολογισμός',yN:'Ετήσιο ενοίκιο προς τη μέση ζητούμενη τιμή, προ φόρων και εξόδων. Δικός μας υπολογισμός',vs:'Ακίνητα Vi.Estate, πώληση',vr:'Ακίνητα Vi.Estate, ενοικίαση',mid:'Στον χάρτη το ενοίκιο εμφανίζεται στο μέσο του εύρους',avs:'μέση τιμή'},offer:'Ζητούμενες τιμές, όχι συναλλαγών',upd:'ενημέρωση',src:'Πηγή',
addC:'Προσθήκη στη σύγκριση',rmC:'Αφαίρεση από τη σύγκριση',cmp:'Σύγκριση',cmpT:'Σύγκριση περιοχών',cmpN:'Επιλεγμένες περιοχές',cmpMax:'Έως 4 περιοχές',close:'Κλείσιμο',back:'Στη λίστα περιοχών',
prices:'Τιμές',tr:'Μεταφορές και αποστάσεις',buyD:'Πώληση',rentD:'Ενοικίαση',type:'Τύπος ακινήτου',
types:{flat:'Διαμέρισμα',maisonette:'Μεζονέτα',villa:'Βίλα',house:'Μονοκατοικία',studio:'Studio',loft:'Loft',land:'Οικόπεδο',shop:'Κατάστημα',office:'Γραφείο',building:'Κτίριο',storage:'Αποθήκη',parking:'Θέση στάθμευσης',business:'Επαγγελματικός χώρος'},
state:'Κατάσταση',market:'Παλαιότητα',prim:'Νεόδμητα',sec:'Μεταχειρισμένα',rooms:'Υπνοδωμάτια από',found:'Ακίνητα',ask:'–',bnd:'Όριο',bs:{mun:'Πολεοδομική ενότητα Δήμου Θεσσαλονίκης, ΦΕΚ 199/Δ/2024, ελαφρώς εξομαλυμένο στον χάρτη',part:'Με βάση πολεοδομικές ενότητες και κοινότητες, η γραμμή με τη γειτονική περιοχή είναι κατά προσέγγιση',elstat:'Δημοτικής κοινότητας, ΕΛΣΤΑΤ 2021, ελαφρώς εξομαλυμένο στον χάρτη',osm:'OpenStreetMap, δεν υπάρχει επίσημο όριο',approx:'Κατά προσέγγιση με βάση τους δρόμους, δεν υπάρχει επίσημο όριο',hand:'Τροποποιήθηκε χειροκίνητα'},mo:'/μήνα',bd:['υ/δ'],approx:'Η θέση είναι κατά προσέγγιση',thess:'Θεσσαλονίκη',halk:'Χαλκιδική',
noGeo:'χωρίς σημείο στον χάρτη',km:'χλμ.',err:'Η φόρτωση των δεδομένων απέτυχε. Ανανεώστε τη σελίδα.',photo:'Φωτογραφία',approxB:'Όρια: Δήμος Θεσσαλονίκης, ΕΛΣΤΑΤ 2021, OpenStreetMap. Όπου δεν υπάρχει επίσημο όριο, αναφέρεται στην καρτέλα.',less3:'Χωρίς στοιχεία: λιγότερα από 3 ακίνητα',less:'κάτω από',more:'πάνω από'},
en:{addOne:'Add one more',bestN:'A dot marks the best value in each row. ',totalD:'Districts',tapD:'Select a district on the map or in the list',tb:{o:'Overview',p:'Prices',n:'Nearby',a:'Listings'},share:'Share',copied:'Link copied',open:'View listing',call:'Call',about:'About the area',backL:'Back to listings',flr:'Floor',yb:'Year built',stt:'Condition',
sorts:{'':'Default order',pa:'Cheapest first',pd:'Most expensive first',md:'Largest first'},sortS:{'':'Default order',pa:'Cheapest',pd:'Priciest',md:'Largest'},sort:'Sort by',here:'At the same spot',objsV:'Vi.Estate listings in this district',objsB:'Vi.Estate listings up to ',objsM:'Show these listings on the map',drop:'Remove filter',req:'Didn’t find the right one? Send us a request',isNew:'New',cut:'Price reduced',retry:'Try again',sqmT:'Floor area for ',
capT:'Type',capR:'Construction status',capG:'Region',rdy:{done:'Ready',uc:'Under construction'},noUc:'Homes under construction are not rented out',moreP:'More options',ind:'Other measure',srcP:'Which sale price to show',noR:'Properties with no status given on the website: ',pm:'€/m²',ar:'Area',rs:'Bedrooms',bt:'Bathrooms',ppmO:'Price per m²',dt:'Details',sq:'m²',mp:'On map',avd:'Average asking price in the district',city:'Thessaloniki',agency:'Vi.Estate',leadCity:'City districts: prices and amenities',leadAg:'Vi.Estate listings on the map',
yld:'Yield',yoy:'Annual price change',avg:'Asking',rd:{s:'Actual sales',m:'Actual sales, €/m²',mid:'Half of all sales fall within',old:'Buildings over 25 years old',fresh:'Buildings up to 10 years old',note:'Median for apartments. Number of sales in brackets. Prices come from sale contracts and may be below the amount actually paid',wide:'Too little data for this district alone; showing the zone',src:'Greek Ministry of Finance, property transfer registry'},shell:'Unfinished',fin:'Finished',
groups:{centre:'Centre',east:'East','east-coast':'East coast',north:'North',west:'West'},find:'Find a district',findP:'e.g. Toumba',reset:'Clear filters',
maxSale:'Sale price per m² up to',maxRent:'Rent per m² up to',capB:'My budget',capBm:'My monthly budget',budP:'Enter an amount',budL:'Enter {n} or more',budC:'Clear the budget',budT:'Floor area for ',budH:'For {b} you get about {m} here',budN:'Approximate: the amount divided by the price per m² in the district',perM:'per m²',maxPrice:'Price up to',any:'Any',anyF:'Any',purpose:'Purpose',
tags:{live:'Own home',family:'Family',students:'Students',invest:'Investment',long:'Long let',short:'Short let'},
near:'Near',nearO:{sea:'Sea within 1 km',center:'Centre within 3 km',metro:'Metro within 1 km',school:'5+ schools',uni:'University'},
shown:'Matching districts',ofn:'of',none:'No results. Try fewer filters.',nd:'No data',

mSale:'Sale, €/m²',mRent:'Rent, €/m² a month',mYld:'Annual yield',mYoy:'Annual price change',
range:'Minimum and maximum',newR:'New builds',oldR:'Buildings over 25 years old',rentNew:'Rent, new builds',rentOld:'Rent, buildings over 25 years old',
byCond:'Price by condition',condNote:'Median Vi.Estate asking price, €/m². Number of properties in brackets.',
cond:{reno:'Needs full renovation',cosm:'Needs cosmetic work',shell:'New build, unfinished',ready:'Ready to move in',renov:'Fully renovated',newfin:'New build, finished',uc:'New build, under construction'},
deals:'Actual sale prices',dealsBelt:{city:'Municipality of Thessaloniki',west:'western Thessaloniki',east:'eastern Thessaloniki'},dNew:'New builds',dOld:'Buildings over 5 years old',
str:'Short lets',strCity:'Citywide, not for this district',adr:'Average nightly rate',occ:'Occupancy',yr:'Yearly revenue per listing',
pros:'Pros',cons:'Cons',dist:'Straight-line distances',dc:'To the centre',ds:'To the sea',da:'To the airport',dm:'Nearest metro',dmS:'To the metro',
infra:'Amenities in the district',i:{metro:'Metro stations',bus:'Bus stops',school:'Schools',kinder:'Kindergartens',uni:'University sites',clinic:'Hospitals and clinics',shop:'Supermarkets',park:'Parks, hectares'},
objs:'Properties in the district',noObj:'The agency has no properties here right now.',hideL:'Hide legend',showL:'Show legend',hideP:'Hide panel',showP:'Show panel',allAg:'All Vi.Estate listings',agT:'Vi.Estate listings',showOn:'Show on map',
calc:'Calculator',m2:'Area, m²',buy:'Purchase',rentM:'Monthly rent',
ak:{t:'Asking prices, rents and change',y:'Benchmarks for',g:'change',to:'vs',ck:'checked',m:'method and primary sources are described on the author’s map',cT:'Estimate by condition',no:'Needs renovation',reno:'Renovated',neu:'New build or full reconstruction',cN:'Calculated estimate: the district average adjusted for condition, not sales data',rm:'Rent, €/m² per month',ry:'Rent per year',est:'estimated from nearby districts',near:'change for the nearest zone',yT:'Yield, calculated',yN:'Annual rent against the average asking price, before tax and costs. Our calculation',vs:'Vi.Estate listings, sale',vr:'Vi.Estate listings, rent',mid:'The map uses the middle of the rent range',avs:'average price'},offer:'Asking prices, not sale prices',upd:'updated',src:'Source',
addC:'Add to comparison',rmC:'Remove from comparison',cmp:'Compare',cmpT:'District comparison',cmpN:'Districts selected',cmpMax:'Up to 4 districts',close:'Close',back:'Back to districts',
prices:'Prices',tr:'Transport and distances',buyD:'Sale',rentD:'Rent',type:'Property type',
types:{flat:'Apartment',maisonette:'Maisonette',villa:'Villa',house:'House',studio:'Studio',loft:'Loft',land:'Plot',shop:'Shop',office:'Office',building:'Building',storage:'Storage',parking:'Parking space',business:'Commercial property'},
state:'Condition',market:'Market',prim:'New',sec:'Resale',rooms:'Bedrooms from',found:'Listings',ask:'–',bnd:'Boundary',bs:{mun:'Municipality of Thessaloniki planning unit, Gazette 199/D/2024, slightly smoothed on the map',part:'Based on planning units and communities; the line with the neighbouring district is approximate',elstat:'Municipal community, ELSTAT 2021, slightly smoothed on the map',osm:'OpenStreetMap, no official boundary exists',approx:'Approximate, along streets; no official boundary exists',hand:'Edited manually'},mo:'/month',bd:['bedroom','bedrooms'],approx:'Location is approximate',thess:'Thessaloniki',halk:'Halkidiki',
noGeo:'without a map point',km:'km',err:'Map data failed to load. Please refresh.',photo:'Photo',approxB:'Boundaries: Municipality of Thessaloniki, ELSTAT 2021, OpenStreetMap. Districts without an official boundary are marked in their card.',less3:'No data: fewer than 3 properties',less:'under',more:'over'}};
var t=function(){return I[lang]};
var RAMP=['#f8e8c3','#c7e2cf','#85cbc3','#4ca9ae','#227995','#154c6e'],NOD='#d3d7da';
var $=function(s,r){return(r||document).querySelector(s)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
function pct(){return lang==='ru'?'\u00a0%':'%'}
var nf=function(n,d){if(n==null||isNaN(n))return t().nd;d=d||0;var e=lang==='en',a=Math.abs(n),p=((a+'').length>13?a:+(Math.round(+(a+'e'+d))+'e-'+d)).toFixed(d).split('.');
 return(n<0?'-':'')+p[0].replace(/\B(?=(\d{3})+$)/g,e?',':'.')+(p[1]?(e?'.':',')+p[1]:'')};
var eur=function(n,d){return'€\u00a0'+nf(n,d)};
var sg=function(n){return n==null?t().nd:(n>0?'+':n<0?'−':'')+nf(Math.abs(n),1)+pct()};
var med=function(a){if(!a.length)return null;a=a.slice().sort(function(x,y){return x-y});var m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
var httpUrl=function(u){return /^https?:\/\//.test(u||'')?u:'#'};
/* ссылка на другой сайт */
var ext=function(u,h){return'<a href="'+httpUrl(u)+'" target="_blank" rel="noopener">'+h+'</a>'};
var S={mode:H.get('mode')==='agency'?'agency':'city',d:H.get('d')||'',o:0,tab:'o',metric:'sale',fin:'avg',group:'',q:'',maxSale:0,maxRent:0,tags:[],near:[],cmp:[],
 ready:'',filt:false,deal:'',type:'',cond:'',market:'',maxP:0,rooms:0,region:'',dist:'',at:null,sort:'',limit:30,m2:80,bud:{sale:0,rent:0}};
/* что ещё хранится в адресе: ключ, поле, допустимые значения (список, число или разделы словаря). По ссылке открывается тот же вид */
var URLK=[['show','metric',['rent','yld','yoy']],['src','fin',['deal','shell','fin']],['group','group',['centre','east','east-coast','north','west']],['for','tags','tags'],['near','near','nearO'],['msale','maxSale',4000],['mrent','maxRent',16],
 ['deal','deal',['sale','rent']],['ready','ready',['done','uc']],['region','region',['thess','halk']],['type','type','types'],['cond','cond','cond'],['market','market',['prim','sec']],['maxp','maxP',1e8],['rooms','rooms',4],['in','dist',0],['sort','sort',['pa','pd','md']]];
function own(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function readUrl(){
 URLK.forEach(function(k){
  var v=H.get(k[0]),a=k[2];if(!v)return;
  if(typeof a==='string'){var W=I.ru[a];if(Array.isArray(S[k[1]]))S[k[1]]=v.split('.').filter(function(x,i,b){return own(W,x)&&b.indexOf(x)===i});else if(own(W,v))S[k[1]]=v}
  else if(Array.isArray(a)){if(a.indexOf(v)>=0)S[k[1]]=v}
  else if(a){v=+v;if(v>0&&v<=a)S[k[1]]=v}
  else if(own(DB.by,v))S[k[1]]=v});
 ['sale','rent'].forEach(function(k){var v=+H.get('budget'+(k==='rent'?'r':''));if(v>0&&v<1e8)S.bud[k]=Math.round(v)});
 (H.get('cmp')||'').split('.').forEach(function(d){if(own(DB.by,d)&&S.cmp.indexOf(d)<0&&S.cmp.length<4)S.cmp.push(d)});
 if(S.deal==='rent'&&S.ready==='uc')S.ready='';if(S.mode==='agency'||!own(DB.by,S.d))S.d='';
 S.filt=extra()>0}
function urlState(all){
 var h=new URLSearchParams(),city=S.mode==='city';h.set('mode',S.mode);if(S.d)h.set('d',S.d);if(S.o)h.set('o',S.o);
 URLK.forEach(function(k,i){if(city!==(i<7)&&k[0]!=='group')return;var v=S[k[1]];if(Array.isArray(v))v=v.join('.');if(v&&v!=='sale'||v&&k[0]==='deal')if(v!=='avg')h.set(k[0],v)});
 if(city){if(S.bud.sale)h.set('budget',S.bud.sale);if(S.bud.rent)h.set('budgetr',S.bud.rent);if(S.cmp.length)h.set('cmp',S.cmp.join('.'))}
 if(!up)h.set('lang',lang);return h.toString()}
var DB={},map,G={},dl={},LB=[],pins,base,edge;

var VER=(document.querySelector('meta[name=version]')||{}).content||'';
function load(n,text){return fetch((C.dataUrl||'data/')+n+'.json?v='+VER+'-'+new Date().toISOString().slice(0,13)).then(function(r){if(!r.ok)throw Error(n+' '+r.status);return text===true?r.text():r.json()})}
/* вшитая версия: берём свежие данные с хостинга, а если их нет или они старее, показываем вшитые */
function fresh(E){
 if(!C.remoteUrl)return Promise.resolve(E);
 var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},5000),one=function(n){return fetch(C.remoteUrl.replace(/\/*$/,'/')+n+'.json?v='+new Date().toISOString().slice(0,13),{signal:ctl.signal}).then(function(r){if(!r.ok)throw Error(n+' '+r.status);return r.json()})};
 return Promise.all(['districts','stats','listings'].map(one)).then(function(a){
  if(!Array.isArray(a[0])||!a[0].length||!a[0].every(function(d){return d.id&&d.ring&&d.label&&d.name&&d.text})||!a[1].districts||!a[1].ranges||!a[1].deals||!a[1].str||!Array.isArray(a[2].items)||!(a[2].updated>=E.listings.updated))return E;
  return{basemap:E.basemap,districts:a[0],stats:a[1],listings:a[2]}}).catch(function(){return E}).finally(function(){clearTimeout(tm)});
}
var get=window.VIMAP_DATA?fresh(window.VIMAP_DATA):(function(b){b.catch(function(){});return Promise.all(['districts','stats','listings'].map(load)).then(function(a){return{basemap:b,districts:a[0],stats:a[1],listings:a[2]}})})(load('basemap',true));
get.then(function(d){DB=d;if(d.stats.asking&&d.stats.asking.source)CR=C.askCredit||'off';prep();if(!has('avg'))S.fin='deal';readUrl();shell();init();if(C.cityFeed)fetch(C.cityFeed).then(function(r){return r.json()}).then(function(f){DB.city=normCity(f);render()}).catch(function(){});return d.basemap})
 .catch(function(e){console.error(e);$('#app').className='';$('#app').innerHTML='<div class="err"><p>'+esc(t().err)+'</p><button class="btn">'+t().retry+'</button></div>';$('.err .btn').onclick=function(){location.reload()}});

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
  var g=st.registry&&st.registry.items[s.reg];d.reg=g||null;d.f_deal={v:g?g.all[0]:null};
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
function fmt(v,d){if(d.ask&&S.metric==='rent')return askRent(d);return v==null?t().nd:S.metric==='sale'?eur(v):S.metric==='rent'?eur(v,1):S.metric==='yld'?nf(v,1)+pct():sg(v)}
/* «Мой бюджет»: сколько метров выходит на сумму. Для продажи и аренды суммы свои; числа: ползунок от, до, шаг и с какой суммы считать */
var BUD={sale:[30000,600000,5000,5000],rent:[200,3000,50,50]};
function budK(){return S.mode==='city'&&BUD[S.metric]?S.metric:''}
function bud(){var k=budK(),v=k?S.bud[k]:0;return k&&v>=BUD[k][3]?v:0}
function sqms(d){var v=bud()&&val(d);return v>0?Math.round(bud()/v):null}
function m2(n){return nf(n)+'\u00a0'+t().sq}
function budSum(){return eur(bud())+(S.metric==='rent'?' '+t().mo:'')}
var MK={sale:'mSale',rent:'mRent',yld:'mYld',yoy:'mYoy'};
function brk(){return BR[S.metric!=='sale'?(DB.stats.asking&&S.metric==='rent'?'askRent':S.metric):isReg()?'deal':S.fin==='avg'&&DB.stats.asking?'ask':'sale']}
var BR={deal:[1100,1300,1500,1700,1900],sale:[1500,1900,2300,2700,3100],rent:[7,8,9,10,11],yld:[3.6,4,4.4,4.8,5.4],yoy:[0,3,6,9,13],ask:[1400,1700,2100,2500,2900],askRent:[6.5,8,9.5,11,13]};
function color(v){if(v==null)return NOD;var b=brk(),i=0;while(i<5&&v>=b[i])i++;return RAMP[i]}
function match(d){
 if(S.group&&d.group!==S.group)return false;
 if(S.q&&found().indexOf(d.id)<0)return false;
 if(S.maxSale){var p=saleVal(d);if(p==null||p>S.maxSale)return false}
 if(S.maxRent&&(d.rent==null||d.rent>S.maxRent))return false;
 if(!S.tags.every(function(x){return d.tags.indexOf(x)>=0}))return false;
 return S.near.every(function(n){return n==='sea'?d.dist.sea!=null&&d.dist.sea<=1:n==='center'?d.dist.center<=3:n==='metro'?d.infra.metro>0||d.dist.metro[1]<=1:n==='school'?d.infra.school>=5:d.infra.uni>0});
}
/* поиск: по названиям на трёх языках, а если их нет, по описаниям и местам объектов (Аретсу, Неа Крини, Триади) */
function found(){
 var q=norm(S.q.trim()),has=function(x){return norm(x).indexOf(q)>=0},ids=function(f){return DB.districts.filter(f).map(function(d){return d.id})};
 if(G.fq!==q){G.fq=q;G.fr=ids(function(d){return LANGS.some(function(l){return has(d.name[l])})});
  if(!G.fr.length&&q.length>2)G.fr=ids(function(d){return LANGS.some(function(l){return has(d.text[l].d)})||d.obj.some(function(o){return has(o.area||'')})})}
 return G.fr}
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function mObj(o){
 return(!S.deal||o.deal===S.deal)&&(!S.type||o.type===S.type)&&(!S.cond||o.cond===S.cond)&&(!S.market||(S.market==='prim'?PRIM.indexOf(o.cond)>=0:!!o.cond&&PRIM.indexOf(o.cond)<0))
 &&(!S.maxP||(o.price>0&&o.price<=S.maxP))&&(!S.rooms||o.rooms>=S.rooms)&&(!S.region||(S.region==='halk')===o.hal)&&(!S.ready||rdy(o)===S.ready)&&(!S.dist||o.d===S.dist)&&(!S.group||!!o.d&&!!DB.by[o.d]&&DB.by[o.d].group===S.group);
}

/* каркас */
function shell(){
 $('#app').innerHTML='<div class="top"></div><div class="mapwrap"><div id="map"></div><div class="leg"><button class="ltab" data-a="legend" aria-controls="legend"><i></i></button><div class="legend" id="legend"></div></div><div class="cmpwrap"></div></div><div class="panel"><button class="tab" data-a="panel" aria-controls="side"></button><div class="side" id="side" tabindex="-1"></div></div><dialog aria-labelledby="ct"></dialog><div class="toast" role="status"></div>';$('#app').className='';
 $('#app').dataset.mode=S.mode;$('.mapwrap').addEventListener('click',onAct);$('.top').addEventListener('click',onAct);$('.panel').addEventListener('click',onAct);$('dialog').addEventListener('click',function(e){if(e.target===this)this.close();else onAct(e)});
 var s=$('.side');s.addEventListener('input',onInput);s.addEventListener('change',function(e){if(e.target.id==='bud')$('.low').textContent=budLow()});
 /* фото, которое не открылось, убираем; событие error не всплывает, поэтому ловим его на спуске */
 s.addEventListener('error',imgOff,true);$('#map').addEventListener('error',imgOff,true);
 /* строка списка и карточка объекта подсвечивают своё место на карте */
 if(HOVER)['mouseover','mouseout'].forEach(function(n){s.addEventListener(n,function(e){var b=n==='mouseover'&&e.target.closest('.row,.obj'),v=b?b.dataset.v:'';if(S.mode==='city'){if(!S.d&&(G.hov||'')!==v){G.hov=v;marks()}}else pinOn(+v)})});
 document.addEventListener('keydown',function(e){
  if(e.target.getAttribute&&e.target.getAttribute('role')==='tab'&&/^Arrow(Left|Right)$/.test(e.key)){var a='opna',i=a.indexOf(S.tab)+(e.key==='ArrowRight'?1:3);$('.tabs [data-v='+a[i%4]+']').click();return}
  if(e.key==='Escape'&&!$('dialog').open&&!e.target.closest('input,select')){if(S.o)closeObj();else if(S.d)pick('')}});
 $('dialog').addEventListener('close',function(){if(!G.dlg)return;G.dlg=0;S.d||S.o?hash():unhist()});
 /* «Назад» в браузере и на телефоне закрывает открытую карточку, а не уводит со страницы */
 window.addEventListener('popstate',function(e){
  if(G.bk){var re=G.re;G.bk=G.re=0;return hash(re)}
  if(!e.state)return location.reload(); /* в открытую карту вставили другую ссылку на неё же */
  if(G.dlg){G.dlg=0;$('dialog').close();if(S.d)return hash()}
  var h=e.state.vi,o;if(!h){if(S.o)closeObj(1);else if(S.d)pick('',0,1);else if(e.state.m!==S.mode)setMode(e.state.m)}
  else if(h.o){o=byId(h.o);if(o){if(!o.city&&S.mode!=='agency')setMode('agency');openObj(o,1)}}else if(h.d)pick(h.d,0,1)});
}
function imgOff(e){var i=e.target,f;if(i.tagName!=='IMG')return;f=i.closest('figure');if(!f)return i.remove();var p=i.closest('.photo');f.remove();if(p&&!$('figure',p))p.remove()}
function byId(id){return DB.listings.items.concat(DB.city||[]).find(function(o){return String(o.id)===String(id)})}
/* телефон и планшет стоя: панель снизу, поэтому объект открывается в ней, а не окном поверх карты */
function small(){return $('.tab').offsetWidth>0}
/* объект открывается в панели, а не окном на карте: телефон, в том числе на боку, и низкое окно */
function inside(){return small()||innerHeight<=520}
/* прокрутить панель так, чтобы e оказался на gap точек ниже её верха */
function toTop(e,gap){var s=$('.side');s.scrollTop+=e.getBoundingClientRect().top-s.getBoundingClientRect().top-gap}
/* с клавиатуры: фокус переходит в открытую карточку */
function focusCard(){var e=$(small()?'.side .x':'.back');if(e)e.focus({preventScroll:true})}
function toast(x){var e=$('.toast');e.textContent=x;e.classList.add('on');clearTimeout(G.tt);G.tt=setTimeout(function(){e.classList.remove('on')},2200)}
function share(){
 var u=(C.pageUrl||HOST.href).split('#')[0].replace(/([?&])lang=\w*&?/,'$1').replace(/[?&]$/,'')+'#'+urlState(),n=S.o?byId(S.o):null,x=n?price(n)+', '+meta(n):S.d?DB.by[S.d].name[lang]+', '+ttl()+': '+fmt(val(DB.by[S.d]),DB.by[S.d]):document.title,
  old=function(){var a=document.createElement('textarea');a.value=u;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();if(ok)toast(t().copied);else window.prompt(t().share,u)},
  copy=function(){if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(u).then(function(){toast(t().copied)},old);else old()};
 if(!HOVER&&navigator.share)navigator.share({title:'Vi.Estate',text:x,url:u}).catch(function(e){if(e.name!=='AbortError')copy()});else copy()}
function top(){
 document.documentElement.lang=lang;var ap=$('#app');if(ap.dataset.mode!==S.mode){ap.dataset.mode=S.mode;map.invalidateSize({animate:false,pan:false})}document.title=(S.mode==='city'&&S.d?DB.by[S.d].name[lang]+': '+t().tb.p.toLowerCase()+' | ':'')+'Vi.Estate: '+(S.mode==='city'?t().city:t().leadAg);
 put($('.top'),'<div class="mode" role="group">'+['city','agency'].map(function(m){return'<button data-a="mode" data-v="'+m+'" aria-pressed="'+(S.mode===m)+'">'+t()[m]+'</button>'}).join('')+'</div><div class="end"><h1 class="lead">'+(S.mode==='city'?t().leadCity:t().leadAg)+'</h1>'+(up?'':'<div class="lang" role="group">'+LANGS.map(function(l){return'<button data-a="lang" data-v="'+l+'" aria-pressed="'+(l===lang)+'">'+l.toUpperCase()+'</button>'}).join('')+'</div>')+'</div>');
}
function put(e,h){if(e._h!==h){e._h=h;e.innerHTML=h}}
function onAct(e){
 var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,v=b.dataset.v;
 if(/^(kind|ready|group|region|reset)$/.test(a)){S.at=null;if(a!=='kind'&&a!=='ready')S.dist=''}
 if(a==='mode')setMode(v);
 else if(a==='panel')panel(off());
 else if(a==='legend'){var A=$('#app');if(A.dataset.legend)delete A.dataset.legend;else A.dataset.legend='off';legTab()}
 else if(a==='lang'){lang=v;render();if(G.pop&&G.pop.isOpen())G.pop.setContent(G.pop.f())}
 else if(a==='kind'){if(S.mode==='city')S.deal=S.metric=v;else{S.deal=S.deal===v?'':v;S.metric=S.deal||'sale'}if(S.metric==='rent'&&S.ready==='uc')S.ready='';S.maxP=0;S.limit=30;render();seen()}
 else if(a==='ready'){S.ready=S.ready===v?'':v;S.limit=30;render();seen()}
 else if(a==='budx'){var f=$('#bud');f.value='';budIn(f);if(HOVER)f.focus()}
 else if(a==='metric'){S.metric=S.metric===v?'sale':v;render()}
 else if(a==='fin'){S.fin=v;S.metric='sale';render()}
 else if(a==='group'){S.group=S.group===v?'':v;S.region='';S.limit=30;render();S.mode==='city'?fit():fitObj()}
 else if(a==='tag'||a==='near'){var k=a==='tag'?S.tags:S.near,i=k.indexOf(v);i<0?k.push(v):k.splice(i,1);render()}
 else if(a==='region'){S.region=S.region===v?'':v;S.group='';S.limit=30;render();fitObj()}
 else if(a==='reset'){S.q=S.type=S.cond=S.market='';if(S.mode==='city'){S.fin=has('avg')?'avg':'deal';if(S.metric!=='rent')S.metric='sale'}S.maxSale=S.maxRent=S.maxP=S.rooms=0;S.tags=[];S.near=[];S.group='';if(S.mode==='agency'){S.deal=S.ready=S.region='';S.metric='sale'}render();seen()}
 else if(a==='d'){pick(v);if(!e.detail)focusCard()}
 else if(a==='back'){var w=S.o||S.d;S.o?closeObj():pick('');if(!e.detail&&w&&(w=$('.row[data-v="'+w+'"],.obj [data-a=pin][data-v="'+w+'"]')))w.focus()}
 else if(a==='tab'){S.tab=v;var y0=$('.side').scrollTop;side();$('.side').scrollTop=0;toTop($('.pane'),$('.tabs').offsetHeight+18);if($('.side').scrollTop>y0)$('.side').scrollTop=y0;if(!e.detail)$('.tabs [aria-selected=true]').focus({preventScroll:true})}
 else if(a==='share')share();
 else if(a==='dist'){clear();S.dist=v;setMode('agency');fitObj()}
 else if(a==='budag'){clear();S.deal=S.metric;S.maxP=bud();setMode('agency')}
 else if(a==='drop'){if(v==='maxP')S.maxP=0;else if(v==='at')S.at=null;else S.dist='';S.limit=30;render()}
 else if(a==='cmp'){var j=S.cmp.indexOf(v);if(j>=0)S.cmp.splice(j,1);else if(S.cmp.length<4)S.cmp.push(v);side();cmpBar();paint();hash();if($('dialog').open){if(S.cmp.length<2)$('dialog').close();else cmpOpen()}}
 else if(a==='cmpgo')cmpOpen();
 else if(a==='cmpx'){S.cmp=[];side();cmpBar();paint();hash()}
 else if(a==='close')$('dialog').close();
 else if(a==='more'){S.limit+=30;side()}
 else if(a==='allag')allAg();
 else if(a==='pin'){if(S.mode==='city')allAg();var o=byId(v);if(o&&o.lat){map.setView([o.lat,o.lon],Math.max(map.getZoom(),15),{animate:false});openObj(o)}}
}
/* после фильтра на экране не осталось ни одной метки: показываем все подошедшие */
function seen(){if(S.mode==='agency'&&!(G.pins||[]).some(function(c){return map.getBounds().contains([c.la,c.lo])}))fitObj()}
function clear(){S.region=S.group=S.deal=S.ready=S.type=S.cond=S.market=S.dist='';S.at=null;S.maxP=S.rooms=0}
function allAg(){clear();setMode('agency')}
function onInput(e){
 var k=e.target.dataset.k;if(!k)return;
 if(k==='m2'){S.m2=Math.max(0,+e.target.value||0);$('#calc').innerHTML=calc(DB.by[S.d]);return}
 if(k==='bud'||k==='budr')return budIn(e.target);
 if(k!=='sort')S.at=null;S[k]=k==='q'||e.target.tagName==='SELECT'&&k!=='rooms'?e.target.value:+e.target.value;
 if(e.target.type==='range'&&+e.target.value===+e.target.max)S[k]=0;
 if(e.target.type==='range')track(e.target);S.limit=30;var o=$('#o_'+k);if(o)o.textContent=rangeTxt(k);$('details.f .n').textContent=extra()||'';if(k==='sort'){$('#list').innerHTML=listAg();$('[data-k=sort]').focus();return hash()}
 $('#list').innerHTML=S.mode==='city'?listCity():listAg();drawPins();paint();hash();if(e.target.type!=='range')seen();
}
/* поле и ползунок показывают одну сумму; тысячи разделяются прямо при вводе, курсор остаётся у своей цифры */
function budIn(e){
 var k=budK(),f=$('#bud'),r=$('#budr');
 /* ползунок до упора влево: бюджет выключен, как после крестика */
 if(e===r){S.bud[k]=+r.value>+r.min?+r.value:0;f.value=S.bud[k]?nf(S.bud[k]):''}
 else{var x=f.value,n=x.slice(f.selectionStart).replace(/\D/g,'').length,v=S.bud[k]=+x.replace(/\D/g,'').slice(0,8),y=f.value=v?nf(v):'',p=y.length;while(n>0&&p>0)if(/\d/.test(y[--p]))n--;if(document.activeElement===f)f.setSelectionRange(p,p);r.value=v}
 track(r);$('.bud button').hidden=!S.bud[k];$('.low').textContent='';
 cancelAnimationFrame(G.rb);G.rb=requestAnimationFrame(function(){labels();legend()});
 /* список длинный: обновляется, когда ползунок на миг остановился */
 clearTimeout(G.rt);G.rt=setTimeout(function(){var l=$('#list');if(l&&!S.d&&budK())l.innerHTML=listCity();hash()},90)}
/* закрашенная часть ползунка */
function part(v,a,b){return Math.max(0,Math.min(1,(v-a)/(b-a))).toFixed(4)}
function track(e){e.style.setProperty('--p',part(e.value,e.min,e.max))}
function rangeTxt(k){var v=S[k];return v?eur(v,k==='maxRent'?1:0):t().any}
function setMode(m){S.mode=m;S.d='';S.o=0;S.tab='o';S.limit=30;G.lt=0;map.closePopup();render(0)} /* карта остаётся там, где её оставили */
/* телефон: закладка сворачивает панель, карта занимает весь экран. Панель едет поверх карты, размер карты меняется один раз */
var panT;
function off(){return $('#app').dataset.panel==='off'}
function tabTxt(){var b=$('.tab'),o=!off();b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',b.title=o?t().hideP:t().showP)}
function panel(open,then){
 var a=$('#app'),end=function(){delete a.dataset.panel;map.invalidateSize({pan:false});then&&then()};clearTimeout(panT);
 if(!open){a.dataset.panel='off';map.invalidateSize({pan:false})}
 else{a.dataset.panel='in';window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches?end():panT=setTimeout(end,240)}
 tabTxt();
}
/* open: карточка только что открыта, для неё одна запись в истории, чтобы «Назад» её закрывала.
   Пока браузер убирает прошлую запись (G.bk), историю не трогаем: это сделает popstate */
function hash(open){
 if(G.bk){if(open)G.re=1;return}
 var u='#'+urlState(),c=S.o||S.d||G.dlg,st={vi:c?{d:S.d,o:S.o}:0,m:S.mode},had=history.state&&history.state.vi,f=open&&c&&!had?'pushState':'replaceState';
 try{history[f](st,'',u)}catch(e){try{history[f](st,'')}catch(x){return}}
 if(f==='pushState')G.pu=1}
/* карточку закрыли кнопкой: убираем её запись из истории */
function unhist(){if(history.state&&history.state.vi&&!G.bk&&G.pu){G.bk=1;G.pu=0;history.back()}else hash()}
/* stay: район выбран нажатием на карте, она остаётся на месте; закрытие такой карточки её тоже не двигает */
function pick(id,stay,nav){
 var was=S.d,s=$('.side'),y=0;S.d=DB.by[id]?id:'';if(S.d){S.mode='city';if(S.o){S.o=0;map.closePopup()}G.stay=stay;if(!was)G.lt=s.scrollTop}else{S.tab='o';y=G.lt||0}
 var go=function(){if(!G.stay)S.d?fitD([DB.by[id]]):fit()};if(s.scrollTop&&S.d)s.scrollTop=0;
 G.nav=nav?1:S.d&&!was?2:!S.d&&was?3:1;
 if(small()&&(S.d&&off()||$('#app').dataset.panel==='in')){render();panel(true,go)}else if($('#app').dataset.mode!==S.mode){render();go()}else{go();render(0)}if(y)s.scrollTop=y}

/* панель */
function range(k,label,max,step,min){var v=S[k]||max;return'<label class="w"><span class="lbl">'+label+': <b id="o_'+k+'">'+rangeTxt(k)+'</b></span>'+slide('data-k="'+k+'"',v,min,max,step)+'</label>'}
function slide(a,v,min,max,step){return'<span class="sl"><input type="range" '+a+' min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" style="--p:'+part(v,min,max)+'"></span>'}
/* ползунок под пальцем. Кружок ловится и рядом с ним, по дорожке можно просто нажать. Пока его тянут, страница стоит; движение
   вверх или вниз мимо кружка листает панель. У края экрана телефон принимает палец за жест «назад», поэтому там касание забираем сразу */
function finger(w){
 var r=w.firstChild,K=HOVER?18:28,g=-1,x,y,d;
 function put(X){var b=r.getBoundingClientRect(),o=r.value;r.value=+r.min+Math.max(0,Math.min(1,(X-b.left-K/2)/(b.width-K)))*(r.max-r.min);if(r.value!==o)r.dispatchEvent(new Event('input',{bubbles:true}))}
 function on(e,f){w.addEventListener(e,f,{passive:false})}
 on('touchstart',function(e){
  if(e.touches.length>1)return;
  var b=r.getBoundingClientRect(),t=e.touches[0];x=t.clientX;y=t.clientY;d=x-b.left-K/2-part(r.value,r.min,r.max)*(b.width-K);
  if(Math.abs(d)>36)d=0;g=d||x<36||x>innerWidth-36?1:0;if(g){e.preventDefault();w.classList.add('on')}});
 on('touchmove',function(e){
  var t=e.touches[0],a=Math.abs(t.clientX-x),b=Math.abs(t.clientY-y);if(!g&&(a>3||b>3)){g=a>b?1:-1;if(g>0)w.classList.add('on')}
  if(g>0){e.preventDefault();if(a>2||d===0)put(t.clientX-d)}});
 on('touchend',function(e){if(g>=0){e.preventDefault();if(!g)put(x)}g=-1;w.classList.remove('on')});
 on('touchcancel',function(){g=-1;w.classList.remove('on')})}
/* сумма меньше самой низкой: после ввода подсказываем, с какой считать */
function budLow(){var k=budK(),v=k&&S.bud[k];return v&&v<BUD[k][3]?t().budL.replace('{n}',eur(BUD[k][3])):''}
function budBox(){
 var T=t(),k=budK(),b=BUD[k],v=k&&S.bud[k];if(!k)return'';
 return'<div class="sec reg bud"><label class="cap" for="bud">'+(k==='rent'?T.capBm:T.capB)+'</label><div class="bf"><input id="bud" data-k="bud" inputmode="numeric" autocomplete="off" placeholder="'+T.budP+'" value="'+(v?nf(v):'')+'"><button data-a="budx" aria-label="'+T.budC+'"'+(v?'':' hidden')+'>×</button></div><p class="low" role="status">'+budLow()+'</p>'+slide('id="budr" data-k="budr" aria-label="'+(k==='rent'?T.capBm:T.capB)+'"',v,b[0]-b[2],b[1],b[2])+'</div>'}
function chips(a,arr,names,on){return arr.map(function(k){return'<button class="chip" data-a="'+a+'" data-v="'+k+'" aria-pressed="'+on(k)+'">'+names[k]+'</button>'}).join('')}
/* виды недвижимости, которые сейчас есть у агентства */
/* в списках фильтров только то, что сейчас есть у агентства */
function present(f,T){var o={};Object.keys(T).forEach(function(k){if(S[f]===k||DB.listings.items.some(function(x){return x[f]===k}))o[k]=T[k]});return o}
function sel(k,label,opts){return'<label class="s-'+k+'"><span class="lbl">'+label+'</span><select data-k="'+k+'"><option value="">'+t().anyF+'</option>'+Object.keys(opts).map(function(o){return'<option value="'+o+'"'+(String(S[k])===o?' selected':'')+'>'+opts[o]+'</option>'}).join('')+'</select></label>'}
function side(keep){
 var s=$('.side'),y=keep===0?0:s.scrollTop,fo=$('details.f'),op=S.o&&inside()&&byId(S.o),R='.reg:not(.bud) .opts',x=$(R)?$(R).scrollLeft:0,a=document.activeElement,f=s.contains(a)&&a.dataset.a?'[data-a="'+a.dataset.a+'"]'+(a.dataset.v!=null?'[data-v="'+a.dataset.v+'"]':''):'';
 if(fo)S.filt=fo.open;
 s.innerHTML=op?objCard(op):S.mode==='agency'?agency():S.d?card(DB.by[S.d]):cityList();
 s.querySelectorAll('.sl').forEach(finger);
 s.scrollTop=y;if(x&&$(R))$(R).scrollLeft=x;
 if(f&&(f=$('.side '+f)))f.focus({preventScroll:true});
}
/* секция с подписью сверху */
function sec(cap,html,c){return'<div class="sec'+(c?' '+c:'')+'"><span class="cap">'+cap+'</span><div class="opts" role="group" aria-label="'+cap+'">'+html+'</div></div>'}
var REG=['centre','east','east-coast','north','west'];
function main3(){
 var T=t(),ag=S.mode==='agency',ty=ag?S.deal:S.metric,set=function(v,l){return'<button class="chip" data-a="region" data-v="'+v+'" aria-pressed="'+(S.region===v)+'">'+l+'</button>'};
 return'<div class="secs">'+sec(T.capT,chips('kind',['sale','rent'],{sale:T.buyD,rent:T.rentD},function(k){return ty===k}))
 +(ag?sec(T.capR,chips('ready',['done','uc'],T.rdy,function(k){return S.ready===k}).replace('data-v="uc"','data-v="uc"'+(ty==='rent'?' disabled title="'+T.noUc+'"':''))):'')
 +budBox()+sec(T.capG,(ag?set('thess',T.thess):'')+chips('group',REG,T.groups,function(k){return S.group===k})+(ag?set('halk',T.halk):''),'reg')+'</div>';
}
/* сколько параметров выбрано внутри «Ещё» */
function extra(){return S.mode==='city'?(S.metric==='yld'||S.metric==='yoy'?1:0)+(S.metric==='sale'&&S.fin!==(has('avg')?'avg':'deal')?1:0)+(S.q?1:0)+(S.maxSale?1:0)+(S.maxRent?1:0)+S.tags.length+S.near.length:['type','cond','market','maxP','rooms'].filter(function(k){return S[k]}).length}
function moreHead(){return'<details class="f"'+(S.filt?' open':'')+'><summary>'+t().moreP+'<span class="n">'+(extra()||'')+'</span></summary><div>'}
function cityList(){
 var T=t(),src={avg:T.avg,deal:T.rd.s,shell:T.shell,fin:T.fin},ind=['yld','yoy'].filter(has);
 return main3()
 +moreHead()+(ind.length?sec(T.ind,chips('metric',ind,T,function(k){return S.metric===k}),'w'):'')
 +sec(T.srcP,chips('fin',['avg','deal','shell','fin'].filter(function(m){return m==='shell'||m==='fin'||has(m)}),src,function(k){return S.metric==='sale'&&S.fin===k}),'w')+'<label class="w"><span class="lbl">'+t().find+'</span><input type="search" data-k="q" autocomplete="off" placeholder="'+t().findP+'" value="'+esc(S.q)+'"></label>'
 +range('maxSale',t().maxSale,4000,100,900)+range('maxRent',t().maxRent,16,.5,5.5)
 +sec(T.purpose,chips('tag',Object.keys(T.tags),T.tags,function(k){return S.tags.indexOf(k)>=0}),'w')
 +sec(T.near,chips('near',Object.keys(T.nearO),T.nearO,function(k){return S.near.indexOf(k)>=0}),'w')
 +'<button class="link w" data-a="reset">'+t().reset+'</button></div></details><div id="list">'+listCity()+'</div>';
}
function listCity(){
 var B=bud(),bo=B?DB.listings.items.filter(function(o){return o.deal===S.metric&&o.price>0&&o.price<=B}).length:0,a=DB.districts.filter(match).sort(function(x,y){var p=val(x),q=val(y);return p==null?q==null?0:1:q==null?-1:B?p-q:q-p}),mx=Math.max.apply(0,a.map(B?sqms:val).filter(function(v){return v!=null}).concat(1));
 return'<p class="cnt"><b>'+(B?t().budT+budSum():ttl())+'</b>'+(a.length<DB.districts.length?t().shown+': '+a.length+' '+t().ofn+' '+DB.districts.length:t().totalD+': '+a.length+'. '+t().tapD)+'</p>'+(B&&bo?'<button class="btn alt go" data-a="budag">'+t().objsB+budSum()+': '+bo+'</button>':'')+(a.length?a.map(function(d){var v=val(d),m=sqms(d);return'<button class="row" data-a="d" data-v="'+d.id+'"><b>'+nm(d)+'</b><span class="v'+(v==null?' nd':'')+'">'+(m!=null?'<small>'+fmt(v,d)+' '+t().perM+'</small><b>'+m2(m)+'</b>':fmt(v,d))+'</span><span class="bar"><i style="width:'+(v>0?(B?m:v)/mx*100:0)+'%;background:'+color(v)+'"></i></span></button>'}).join(''):'<p>'+t().none+'</p><button class="btn alt" data-a="reset">'+t().reset+'</button>')
 +(askOn()?askSrc():'')+'<p class="src">'+(B?t().budN+'. ':'')+(askOn()?t().offer+'. '+(S.metric==='rent'?t().ak.mid+'. ':S.metric==='yld'?t().ak.yN+'. ':''):isReg()?regSrc()+' ':S.metric==='sale'&&S.fin!=='avg'?t().less3+'. '+t().condNote.replace(/\.[^.]*\.$/,'.')+' '+t().upd+' '+dt(DB.listings.updated)+'. ':t().offer+'. '+srcL()+' ')+t().approxB+'</p>';
}
function dt(s){var p=String(s).split('-');if(p.length<2)return esc(s);return(p[2]?+p[2]+'\u00a0':'')+MON[lang][p[2]?0:1].split(' ')[p[1]-1]+' '+p[0]}
/* месяцы: с числом и отдельно */
var MON={ru:['января февраля марта апреля мая июня июля августа сентября октября ноября декабря','январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь'],
 el:['Ιανουαρίου Φεβρουαρίου Μαρτίου Απριλίου Μαΐου Ιουνίου Ιουλίου Αυγούστου Σεπτεμβρίου Οκτωβρίου Νοεμβρίου Δεκεμβρίου','Ιανουάριος Φεβρουάριος Μάρτιος Απρίλιος Μάιος Ιούνιος Ιούλιος Αύγουστος Σεπτέμβριος Οκτώβριος Νοέμβριος Δεκέμβριος'],
 en:Array(2).fill('January February March April May June July August September October November December')};
function regSrc(){var r=DB.stats.registry,R=t().rd;return r?R.note+'. '+t().src+': '+ext(r.url,R.src)+', '+dt(r.from)+'\u00a0– '+dt(r.to)+'.':''}
function regRows(d){var g=d.reg,R=t().rd;if(!g)return'';var f=function(l,a){return a?tr(l,eur(a[0])+' ('+nf(a[1])+')'):''};return'<h3>'+t().deals+', '+t().pm+'</h3><table>'+f(R.m.replace(/,.*/,''),g.all)+tr(R.mid,eur(g.mid[0])+'–'+nf(g.mid[1]))+f(R.fresh,g.new)+f(R.old,g.old)+'</table><p class="src">'+(d.st.regWide?R.wide+': '+esc(g.name)+'. ':'')+regSrc()+'</p>'}
function askOn(){return!!DB.stats.asking&&S.mode==='city'&&(S.metric!=='sale'||S.fin==='avg')}
/* подпись источника появляется, если он записан в stats.asking.source и включён в config.js */
var CR='off';
function askLink(){var a=DB.stats.asking,n=esc(a.source);return CR==='link'?ext(a.url[lang]||a.url.en,n):CR==='name'?n:''}
function askBy(p,q){var l=askLink();return l?p+t().src+': '+l+(q||''):''}
function askRent(d){var a=d.ask;return(a.est?'≈ ':'')+'€\u00a0'+a.rent.map(function(x){return nf(x,x%1?1:0)}).join('–')}
function askSrc(){var my=function(x){return esc(String(x).split('-').reverse().join('.'))},a=DB.stats.asking,k=t().ak,l=askLink();return'<p class="by"><b>'+k.t+(l?': '+l:'')+'</b><span>'+k.y+' '+esc(a.year)+', '+k.g+' '+my(a.growth[1])+' '+k.to+' '+my(a.growth[0])+', '+k.ck+' '+dt(a.checked)+(l?'; '+k.m:'')+'.</span></p>'}
function srcL(){var l=DB.stats.local,k=l?Object.keys(l.sources):[];return t().src+': '+(k.length?k.map(function(x){return esc(x)+' ('+l.sources[x]+')'}).join(', '):'viestate.gr')+', '+dt(l?l.updated:DB.listings.updated)+'.'}
function km(n){return n==null?t().nd:nf(n,1)+'\u00a0'+t().km}
function tr(a,b,c){return'<tr><td>'+a+'</td><td'+(c?' class="nd"':'')+'>'+b+'</td></tr>'}
function calc(d){var k=d.ask,K=t().ak,m=S.m2,b=t().buy+', ';if(k)return tr(b+K.avs,eur(k.avg*m))+tr(b+K.no.toLowerCase(),'≈ '+eur(k.no*m))+tr(b+K.reno.toLowerCase(),'≈ '+eur(k.reno*m))+tr(b+K.neu.toLowerCase(),'≈ '+eur(k.neu*m))+(d.f_deal.v?tr(b+t().rd.s.toLowerCase(),eur(d.f_deal.v*m)):'')+tr(t().rentM,(k.est?'≈ ':'')+eur(k.rent[0]*m)+'–'+nf(k.rent[1]*m))+tr(K.ry,(k.est?'≈ ':'')+eur(k.rent[0]*m*12)+'–'+nf(k.rent[1]*m*12));
 var p=d.sale||d.f_deal.v;return tr(t().buy+' ('+(d.sale?t().avg:t().rd.s).toLowerCase()+')',p?eur(p*S.m2):t().nd)+tr(t().rentM,d.rent?eur(d.rent*S.m2):t().nd)}
function condRows(d){return Object.keys(t().cond).filter(function(c){return c!=='uc'}).map(function(c){var a=DB.stats.local?d.loc&&d.loc.cond[c]:d.cond[c]&&[med(d.cond[c]),d.cond[c].length];return tr(t().cond[c],a?eur(a[0])+' ('+a[1]+')':t().nd,!a)}).join('')}
function tabs(d){return'<div class="tabs" role="tablist">'+['o','p','n','a'].map(function(k){var on=S.tab===k;return'<button role="tab" id="t_'+k+'" aria-controls="pane" tabindex="'+(on?0:-1)+'" data-a="tab" data-v="'+k+'" aria-selected="'+on+'">'+t().tb[k]+(k==='a'?'<i>'+d.obj.length+'</i>':'')+'</button>'}).join('')+'</div>'}
function shareBtn(){return'<button class="sh" data-a="share" aria-label="'+t().share+'" title="'+t().share+'"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 12.5V2.5M6.5 5.5 10 2l3.5 3.5M6 8.500H4.500v9h11v-9H14"/></svg></button>'}
function card(d){
 var T=t();
 return'<button class="back" data-a="back">'+T.back+'</button><div class="head"><div><h2>'+nm(d)+'</h2><span class="loc">'+LANGS.filter(function(l){return l!==lang}).map(function(l){return nm(d,l)}).join('\u00a0· ')+'</span></div><div class="acts">'+shareBtn()+'<button class="x" data-a="back" aria-label="'+T.close+'">×</button></div></div>'
 +tabs(d)+'<div class="pane" id="pane" role="tabpanel" aria-labelledby="t_'+S.tab+'">'+PANE[S.tab](d)+'</div>'}
function nm(d,l){return esc(d.name[l||lang]).replace(/ —/g,'\u00a0—')}
function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
function low(x){return/^\S+[A-Z]/.test(x)?x:x.charAt(0).toLowerCase()+x.slice(1)}
function near(l,v){return'<div><b>'+km(v)+'</b><span>'+l+'</span></div>'}
var PANE={
/* обзор */
o:function(d){
 var x=d.text[lang],T=t(),k=d.ask,K=T.ak,on=S.cmp.indexOf(d.id)>=0,n=d.obj.length,li=function(a){return a.map(function(p){return'<p>'+esc(p)+'</p>'}).join('')};
 var ph=d.photos.length?'<div class="photo'+(d.photos.length>1?' two':'')+'"><div class="strip">'+d.photos.map(function(p){var f=encodeURIComponent(p[0]);return'<figure><img loading="lazy" alt="'+esc(d.name[lang])+'" src="'+(/^https?:/.test(p[0])?esc(p[0]):'https://commons.wikimedia.org/wiki/Special:FilePath/'+f+'?width=640')+'"><figcaption>'+T.photo+': '+(/^https?:/.test(p[0])?esc(p[1]):ext('https://commons.wikimedia.org/wiki/File:'+f,esc(p[1]))+', '+esc(p[2]))+'</figcaption></figure>'}).join('')+'</div></div>':'';
 return(k?'<div class="tag"><b>'+eur(k.avg)+'</b><span>'+T.avd+', <span style="white-space:nowrap">'+T.pm+'</span></span></div>':'')
 +(sqms(d)!=null?'<p class="budl">'+T.budH.replace('{b}',budSum()).replace('{m}','<b>'+m2(sqms(d))+'</b>')+'</p>':'')
 +ph+'<p class="dsc">'+esc(x.d)+'</p>'
 +'<div class="box"><div class="nums six">'+(k?'<div><b>'+askRent(d)+'</b><span>'+K.rm+'</span></div><div><b>'+(k.near?'≈ ':'')+sg(k.yoy)+'</b><span>'+T.mYoy+'</span></div><div><b>'+(d.f_deal.v?eur(d.f_deal.v):'–')+'</b><span>'+T.rd.m+'</span></div>'
  :'<div><b>'+(d.sale?eur(d.sale):'–')+'</b><span>'+T.avg+', '+T.pm+'</span></div><div><b>'+(d.rent?eur(d.rent,1):'–')+'</b><span>'+T.mRent+'</span></div><div><b>'+(d.f_deal.v?eur(d.f_deal.v):'–')+'</b><span>'+T.rd.m+'</span></div>')
 +near(T.dc,d.dist.center)+near(T.ds,d.dist.sea)+near(T.dmS,d.dist.metro[1])+'</div>'+(k?askSrc():'')+'</div>'
 +(k&&(k.est||k.near)?'<p class="src">≈ '+[k.est?K.rm.replace(/,.*/,'')+': '+K.est:'',k.near?K.near:''].filter(Boolean).join('; ')+'.</p>':'')
 +(n?'<button class="btn" data-a="tab" data-v="a">'+T.objsV+': '+n+'</button>':'')
 +'<button class="btn alt" data-a="cmp" data-v="'+d.id+'"'+(!on&&S.cmp.length>3?' disabled title="'+T.cmpMax+'"':'')+'>'+(on?T.rmC:T.addC)+'</button>'
 +'<div class="pc"><div><strong>'+T.pros+'</strong>'+li(x.p)+'</div><div><strong>'+T.cons+'</strong>'+li(x.c)+'</div></div>'},
/* цены */
p:function(d){
 var T=t(),st=DB.stats,k=d.ask,K=T.ak,de=d.st.belt&&st.deals.items[d.st.belt],rg=function(a,dg){return eur(a[0],dg)+'–'+nf(a[1],dg)};
 return(k?'<h3>'+K.cT+', '+T.pm+'</h3><table>'+tr(K.no,eur(k.no))+tr(K.reno,eur(k.reno))+tr(K.neu,eur(k.neu))+tr(K.yT,k.rent.map(function(x){return nf(x*1200/k.avg,1)}).join('–')+pct())+'</table><p class="src">'+K.cN+'. '+askBy('','. ')+K.yT+': '+low(K.yN)+'.</p>':'')
 +'<h3>'+T.calc+'</h3><div class="box pad"><label><span class="lbl">'+T.m2+'</span><input type="number" inputmode="numeric" min="10" max="1000" data-k="m2" value="'+S.m2+'"></label><table id="calc">'+calc(d)+'</table></div>'+(k&&(CR!=='off'||d.f_deal.v)?'<p class="src">'+(askBy('',d.f_deal.v?'; ':'.'))+(d.f_deal.v?T.rd.s+': '+T.rd.src+'.':'')+'</p>':'')
 +regRows(d)+(!k&&(d.sale||d.rent)?'<p class="src">'+T.offer+': n = '+(d.sale?d.loc.sale[1]:d.loc.rent[1])+'. '+srcL()+'</p>':'')
 +'<h3>'+T.byCond+(k?', Vi.Estate':'')+'</h3>'+(d.obj.length||!k?'<table>'+(k&&d.loc?(d.loc.sale?tr(K.vs,eur(d.loc.sale[0])+' ('+d.loc.sale[1]+')'):'')+(d.loc.rent?tr(K.vr,eur(d.loc.rent[0],1)+' ('+d.loc.rent[1]+')'):''):'')+condRows(d)+'</table><p class="src">'+T.condNote+' '+srcL()+'</p>':'<p>'+T.noObj+'</p>')
 +(d.rng?'<h3>'+T.range+', '+T.pm+'</h3><table>'+tr(T.newR,rg(d.rng.new))+tr(T.oldR,rg(d.rng.old))+tr(T.rentNew,rg(d.rng.rnew,1))+tr(T.rentOld,rg(d.rng.rold,1))+'</table><p class="src">'+T.src+': '+ext(st.ranges.url,esc(st.ranges.source))+', '+dt(st.ranges.period)+'.</p>':'')
 +(de||!d.reg?'<h3>'+T.deals+(d.reg?', REMAX':'')+', '+T.pm+'</h3><table>'+(de?tr(T.dNew,eur(de[0]))+tr(T.dOld,eur(de[1])):tr(T.deals,T.nd,1))+'</table>':'')+(de?'<p class="src">'+cap(T.dealsBelt[d.st.belt])+'. '+T.src+': '+ext(st.deals.url,esc(st.deals.source))+', '+esc(st.deals.period)+'.</p>':'')
 +'<h3>'+T.str+'</h3><table>'+tr(T.adr,eur(st.str.adr))+tr(T.occ,nf(st.str.occ,1)+pct())+tr(T.yr,eur(st.str.year))+'</table><p class="src">'+T.strCity+'. '+T.src+': '+ext(st.str.url,esc(st.str.source))+', '+span(st.str.period)+'.</p>'},
/* рядом */
n:function(d){
 var T=t();
 return'<h3>'+T.dist+'</h3><table>'+tr(T.dc,km(d.dist.center))+tr(T.ds,km(d.dist.sea))+tr(T.da,km(d.dist.air))+tr(T.dm+': '+stn(d.dist.metro[0]),km(d.dist.metro[1]))+'</table>'
 +'<h3>'+T.infra+'</h3><table>'+Object.keys(T.i).map(function(k){return tr(T.i[k],nf(d.infra[k]||0,k==='park'?1:0))}).join('')+'</table><p class="src">'+T.src+': OpenStreetMap, Overture Maps, '+dt('2026-12')+'.'+(T.bs[d.border]?' '+T.bnd+': '+low(T.bs[d.border])+'.':'')+'</p>'},
/* объекты агентства */
a:function(d){
 var T=t(),n=d.obj.length;
 return(n?'<button class="btn" data-a="dist" data-v="'+d.id+'">'+T.objsM+'</button><div class="cards">'+d.obj.map(obj).join('')+'</div>':'<p>'+T.noObj+'</p>')+'<button class="btn alt" data-a="allag">'+T.allAg+'</button>'+reqLink()}};
/* период вида 2025-12 – 2026-11 словами */
function span(s){var a=String(s).split(/\s*[–—]\s*/);return a.length===2&&a.every(function(x){return/^\d{4}-\d\d$/.test(x)})?dt(a[0])+'\u00a0– '+dt(a[1]):esc(s)}
function reqLink(){var l=C.request&&C.request[lang];return l?'<p class="req">'+ext((C.site||'')+l,t().req)+'</p>':''}
var LINK={ru:'/ru/nedvizhimost/',el:'/el/akinito/',en:'/en/propertyDetails/'};
function url(o){return o.city?esc(httpUrl(o.url)):(C.site||'https://www.viestate.gr')+LINK[lang]+(+o.id)}
function img(o,z){return o.city?(/^https:/.test(o.img||'')?o.img:''):o.img?'https://'+o.img.replace('/','.spitogatos.gr/')+(o.img.indexOf('im')===0?'.jpg':'_'+(z||'900x675')+'.jpg'):''}
/* сначала видна маленькая копия, чёткое фото грузится, когда карточка подходит к экрану */
function pic(o){var u=img(o),n=/_900x675/.test(u);return'<span class="im">'+(u?(n?'<img class="lo" loading="lazy" alt="" src="'+esc(img(o,'300x220'))+'">':'')+'<img loading="lazy" decoding="async" alt="" src="'+esc(u)+'">':'')}
/* метки: объект появился за последние две недели, цена снижена за последний месяц. Даты записывает программа обновления */
function days(a){var b=DB.listings.updated;return a&&b?(new Date(b)-new Date(a))/864e5:1e9}
function mark(o){return C.badges===false?'':o.was>o.price&&o.price>0&&days(o.cut)<=30?'<i class="mk dn">'+t().cut+'</i>':days(o.since)<=14?'<i class="mk">'+t().isNew+'</i>':''}
function was(o){return o.was>o.price&&o.price>0&&days(o.cut)<=30?' <s>'+eur(o.was)+'</s>':''}
function price(o){return o.price?eur(o.price)+(o.deal==='rent'?' '+t().mo:''):'€\u00a0'+t().ask}
function sqm(o){return o.m2?nf(o.m2)+'\u00a0'+t().sq:''}
function what(o){return[t().types[o.type],sqm(o)].filter(Boolean).join(', ')}
function many(n,a){return lang==='ru'?a[n%10===1&&n%100!==11?0:n%10>1&&n%10<5&&(n%100<10||n%100>20)?1:2]:a[Math.min(n===1?0:1,a.length-1)]}
function meta(o){return[t().types[o.type],sqm(o),o.rooms?o.rooms+' '+many(o.rooms,t().bd):''].filter(Boolean).join(' · ')}
/* этаж в объявлении записан по-гречески */
var FL={'Ισόγειο':['Нулевой этаж','Ground floor'],'Υπερυψωμένο':['Высокий нулевой этаж','Raised ground floor'],'Ημιόροφος':['Полуэтаж','Mezzanine'],'Ημιυπόγειο':['Полуподвал','Semi-basement'],'Υπόγειο':['Подвальный этаж','Basement']};
/* short: без слова «этаж», оно уже в подписи строки */
function floor(f,short){var n=parseInt(f,10),e=lang==='en';if(short&&n)return lang==='el'?f:e?n+(['','st','nd','rd'][n]||'th'):n+'';return lang==='el'?n?f+' όροφος':f:FL[f]?FL[f][+e]:n?n+(e?(['','st','nd','rd'][n]||'th')+' floor':' этаж'):f}
function obj(o,pop){var T=t(),c=function(l,v){return v?'<span><i>'+l+'</i>'+v+'</span>':''},p=pop===true,n=what(o);
 return'<div class="obj" data-v="'+esc(o.id)+'"><a class="cv" href="'+url(o)+'" target="_blank" rel="noopener" aria-label="'+esc(n+', '+(o.area||'')+', '+price(o))+'"></a>'+pic(o)+mark(o)+'<span class="ti"><b>'+n+'</b><span class="loc">'+esc(o.area||'')+'</span></span></span><span class="pr"><b>'+price(o)+'</b>'+was(o)+'</span><span class="sp">'
 +c(T.ar,sqm(o))+c(T.rs,+o.rooms)+c(T.bt,+o.baths)+(o.cond||p?'<span class="st">'+[T.cond[o.cond],p&&o.floor?esc(floor(o.floor)):'',p&&o.exact===false?T.approx:''].filter(Boolean).join('<br>')+'</span>':'')+'</span><span class="ft"><span class="go">'+T.dt+'</span>'
 +(p?'<span class="ic">'+(DB.by[o.d]?'<button class="ab" data-a="d" data-v="'+o.d+'">'+T.about+'</button>':'')+shareBtn()+'</span>':o.lat?'<button class="loc" data-a="pin" data-v="'+o.id+'" title="'+T.showOn+'">'+T.mp+'</button>':'<span class="sub">'+T.noGeo+'</span>')+'</span></div>'}
/* объект целиком в панели, на телефоне */
function objCard(o){
 var T=t(),tel=C.phone&&String(C.phone).replace(/[^\d+]/g,''),f=[[T.ar,sqm(o)],[T.rs,+o.rooms||''],[T.bt,+o.baths||''],[T.flr,o.floor?esc(floor(o.floor,1)):''],[T.yb,/^\d{4}$/.test(o.year||'')?o.year:''],[T.stt,T.cond[o.cond]||''],[T.ppmO,o.ppm?eur(o.ppm):'']].filter(function(x){return x[1]});
 return'<button class="back" data-a="back">'+T.backL+'</button><div class="head"><div><h2>'+what(o)+'</h2><span class="loc">'+esc(o.area||'')+'</span></div><div class="acts">'+shareBtn()+'<button class="x" data-a="back" aria-label="'+T.close+'">×</button></div></div>'
 +'<div class="tag"><b>'+price(o)+'</b>'+was(o)+'</div><div class="obig">'+pic(o)+mark(o)+'</span></div>'
 +'<div class="two"><a class="btn" href="'+url(o)+'" target="_blank" rel="noopener">'+T.open+'</a>'+(tel&&!o.city?'<a class="btn alt" href="tel:'+tel+'">'+T.call+'</a>':'')+'</div>'
 +'<table>'+f.map(function(x){return tr(x[0],x[1])}).join('')+'</table>'+(o.exact===false?'<p class="src">'+T.approx+'.</p>':'')
 +(DB.by[o.d]?'<button class="btn alt" data-a="d" data-v="'+o.d+'">'+T.about+': '+esc(DB.by[o.d].name[lang])+'</button>':'')}
function agency(){
 var T=t();
 return main3()
 +moreHead()+(S.deal==='rent'?range('maxP',T.maxPrice,2000,50,500):range('maxP',T.maxPrice,1200000,10000,80000))
 +sel('type',T.type,present('type',T.types))+sel('rooms',T.rooms,{1:'1',2:'2',3:'3',4:'4'})+sel('cond',T.state,present('cond',T.cond))+sel('market',T.market,{prim:T.prim,sec:T.sec})
 +'<button class="link w" data-a="reset">'+T.reset+'</button></div></details><div id="list">'+listAg()+'</div>';
}
var SORT={pa:function(a,b){return(a.price||1e12)-(b.price||1e12)},pd:function(a,b){return b.price-a.price},md:function(a,b){return b.m2-a.m2}};
function listAg(){
 var tight=$('.side').clientWidth<460,T=t(),I=DB.listings.items,a=I.filter(function(o){return S.at?S.at.indexOf(o.id)>=0:mObj(o)}),q=S.at?'':S.ready,nr=0,x=function(k,l){return'<button class="act" data-a="drop" data-v="'+k+'" title="'+T.drop+'">'+l+'<i>×</i></button>'};
 if(q){S.ready='';nr=I.filter(function(o){return mObj(o)&&!rdy(o)}).length;S.ready=q}
 if(S.sort)a=a.slice().sort(SORT[S.sort]);
 var ch=(S.dist?x('dist',esc(DB.by[S.dist].name[lang])):'')+(S.at?x('at',T.here):'')+(S.maxP?x('maxP',T.maxPrice+' '+eur(S.maxP)):'');
 return'<div class="lh"><p class="cnt"><b>'+(a.length<I.length?T.agT:T.allAg)+'</b>'+T.found+': '+a.length+(a.length<I.length?' '+T.ofn+' '+I.length:'')+', '+T.upd+' '+dt(DB.listings.updated)+'</p>'+(a.length>1?'<label><span class="vh">'+T.sort+'</span><select data-k="sort">'+Object.keys(T.sorts).map(function(k){return'<option value="'+k+'"'+(S.sort===k?' selected':'')+'>'+(tight?T.sortS:T.sorts)[k]+'</option>'}).join('')+'</select></label>':'')+'</div>'
 +(ch?'<div class="acs">'+ch+'</div>':'')+(q&&nr?'<p class="src">'+T.noR+nr+'.</p>':'')
 +(a.length?'<div class="cards">'+a.slice(0,S.limit).map(obj).join('')+'</div>'+(a.length>S.limit?'<button class="btn alt" data-a="more">+'+Math.min(30,a.length-S.limit)+'</button>':''):'<p>'+T.none+'</p><button class="btn alt" data-a="reset">'+T.reset+'</button>')+reqLink()}

/* сравнение */
function cmpBar(){$('.cmpwrap').innerHTML=S.mode==='city'&&S.cmp.length?'<div class="cmpbar"><span>'+(S.cmp.length<2?nm(DB.by[S.cmp[0]])+'. '+t().addOne:t().cmpN+': '+S.cmp.length)+'</span>'+(S.cmp.length<2?'':'<button class="go" data-a="cmpgo">'+t().cmp+'</button>')+'<button class="cl" data-a="cmpx" aria-label="'+t().close+'">×</button></div>':''}
function cmpOpen(){
 var T=t(),D=S.cmp.map(function(i){return DB.by[i]}),g=function(l){return'<tr class="grp"><td colspan="'+(D.length+1)+'"><span>'+l+'</span></td></tr>'};
 var r=function(l,f,s,best){var v=D.map(f),n=v.filter(function(x){return x!=null}),b=n.length>1&&best?Math[best].apply(0,n):null;return'<tr><td>'+l+'</td>'+v.map(function(x){return'<td class="'+(x==null?'nd':b!=null&&s(x)===s(b)?'best':'')+'">'+(x==null?T.nd:s(x))+'</td>'}).join('')+'</tr>'};
 var p=function(v){return nf(v,1)+pct()},n0=function(v){return nf(v)},fc=function(k){return function(d){return d['f_'+k].v}};
 $('dialog').innerHTML='<div class="cmp" style="--n:'+D.length+'"><div class="head"><h2 id="ct">'+T.cmpT+'</h2><button class="x" data-a="close" aria-label="'+T.close+'">×</button></div><div class="sc"><table><thead><tr><td></td>'+D.map(function(d){var w=nm(d).split(' '),z=w.pop();return'<th>'+w.join(' ')+' <span>'+z+'<button data-a="cmp" data-v="'+d.id+'" aria-label="'+T.rmC+'" title="'+T.rmC+'">×</button></span></th>'}).join('')+'</tr></thead><tbody>'
 +g(T.prices+', '+T.pm)+r(T.rd.s,function(d){return d.f_deal.v},eur,'min')+r(T.avg,function(d){return d.sale},eur,'min')+r(T.shell,fc('shell'),eur,'min')+r(T.fin,fc('fin'),eur,'min')
 +r(T.newR,function(d){return d.rng?d.rng.new.map(n0).join('–'):null},function(x){return'€\u00a0'+x})+r(T.oldR,function(d){return d.rng?d.rng.old.map(n0).join('–'):null},function(x){return'€\u00a0'+x})
 +(bud()?r(T.sqmT+budSum(),sqms,m2,'max'):'')+r(T.mRent,function(d){return d.ask?askRent(d):d.rent==null?null:eur(d.rent,1)},function(x){return x})+r(T.mYld,function(d){return d.yld},p,'max')+r(T.mYoy,function(d){return d.yoy},sg)
 +g(T.tr)+r(T.dc,function(d){return d.dist.center},km,'min')+r(T.ds,function(d){return d.dist.sea},km,'min')+r(T.da,function(d){return d.dist.air},km,'min')+r(T.dm,function(d){return d.dist.metro[1]},km,'min')
 +g(T.infra)+Object.keys(T.i).map(function(k){return r(T.i[k],function(d){return d.infra[k]||0},k==='park'?function(v){return nf(v,1)}:n0,'max')}).join('')
 +'</tbody></table>'+(DB.stats.asking?askSrc():'')+'<p class="src">'+T.bestN+T.offer+'. '+T.rd.note+'. '+T.src+': '+T.rd.src+', VALUES / eMakedonia, viestate.gr. '+T.condNote+'</p></div></div>';
 if(!$('dialog').open){$('dialog').showModal();G.dlg=1;hash(1)}
}

/* карта */
/* --- Отрисовка ---
   Подложка и районы нарисованы вместе на плитках. Рисует их отдельный поток, а страница только двигает готовые
   картинки, поэтому перетаскивание и зум не ждут рисования, а районы не могут отстать от подложки.
   Под плитками лежат две готовые картинки (весь край и город): их видно на краю, пока плитка не готова.
   Выделение, сравнение, наведение и метро лежат отдельно, лёгким SVG сверху. */
function painter(){ /* функция целиком уходит в поток, поэтому ничего снаружи не использует */
 var SEA='#96c2ff',FILL=[['land','#f0ede6'],['wood','#dfe7d6'],['park','#d0e2c9'],['beach','#f3e6bf'],['lake','#96c2ff']],
  ROAD=[['r5',14,function(z){return z<15?.9:2.2}],['r4',12.5,function(z){return z<14?1:2.6}],['r3',11,function(z){return z<12?.6:z<14?1.3:3}],['r2',10,function(z){return z<12?.9:z<14?1.8:4}],['r1',0,function(z){return z<12?1.5:z<14?2.6:5}]],
  TONE={r1:[.4,.7],r2:[.42,.66],r3:[.38,.55],r4:[.25,.36],r5:[.16,.24]}, /* насколько улица темнее своего района; в двух самых тёмных цветах: насколько светлее */
  src={},WG={},SD={},D=[],ST=null;
 /* координаты сжаты: целые сотысячные доли градуса, каждая точка хранит разницу с предыдущей */
 function world(a){
  var n=a.length,p=new Float64Array(n),y=0,x=0,b=[9,9,-9,-9];
  for(var i=0;i<n;i+=2){y+=a[i];x+=a[i+1];var q=Math.sin(y*Math.PI/18e6),X=x/36e6+.5,Y=.5-Math.log((1+q)/(1-q))/(4*Math.PI);p[i]=X;p[i+1]=Y;if(X<b[0])b[0]=X;if(X>b[2])b[2]=X;if(Y<b[1])b[1]=Y;if(Y>b[3])b[3]=Y}
  return{p:p,b:b}
 }
 function ring(r){var a=[],y=0,x=0;r.forEach(function(p){var u=Math.round(p[0]*1e5),v=Math.round(p[1]*1e5);a.push(u-y,v-x);y=u;x=v});return world(a)}
 function geo(k){return WG[k]||(WG[k]=(src[k]||[]).map(world))}
 /* в каких районах лежит улица: смотрим в шести метрах слева и справа от её середины. На границе это два разных района */
 function find(x,y){for(var i=0;i<D.length;i++){var b=D[i].b,p=D[i].p,n=p.length,v=false;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;
  for(var a=0,c=n-2;a<n;c=a,a+=2)if((p[a+1]>y)!==(p[c+1]>y)&&x<(p[c]-p[a])*(y-p[a+1])/(p[c+1]-p[a+1])+p[a])v=!v;if(v)return i}return-1}
 function side(k){return SD[k]||(SD[k]=geo(k).map(function(g){
  var p=g.p,at=function(i){var X=(p[i]+p[i+2])/2,Y=(p[i+1]+p[i+3])/2,dx=p[i+2]-p[i],dy=p[i+3]-p[i+1],l=Math.sqrt(dx*dx+dy*dy),e=2e-7/(l||1);return[find(X-dy*e,Y+dx*e),find(X+dy*e,Y-dx*e),l]},
   m=at(Math.max(0,(p.length>>2)-1)*2),sum={},best=0;
  /* середина у самого края города: берём ту пару районов, вдоль которой улица идёт дольше всего */
  if((m[0]<0)!==(m[1]<0))for(var i=0;i+3<p.length;i+=2){var s=at(i),n=s[0]+' '+s[1];sum[n]=(sum[n]||0)+s[2];if(sum[n]>best){best=sum[n];m=s}}
  return m}))}
 function rgb(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
 /* улицы одного класса, собранные по цвету; считается один раз на каждую раскраску карты */
 function groups(k){
  if(ST&&ST.g&&ST.g[k])return ST.g[k];var a=geo(k),o=[],m={};
  if(!ST||!ST.d)o=[{c:'#fff',i:a.map(function(x,i){return i})}];
  else{var W=[255,255,255],T=[];ST.d.forEach(function(s){var c=rgb(s[1]),t=TONE[k][s[4]],q=s[4]?W:[15,47,69];T[s[0]]=c.map(function(v,i){var f=255*(1-s[2])+v*s[2];return s[2]<.5?f:f*(1-t)+t*(v*.45+q[i]*.55)})});
   side(k).forEach(function(s,i){var u=T[s[0]]||W,v=T[s[1]]||W,c='rgb('+u.map(function(x,j){return Math.round((x+v[j])/2)})+')';(m[c]||(o.push(m[c]={c:c,i:[]}),m[c])).i.push(i)})}
  if(ST)(ST.g=ST.g||{})[k]=o;return o}
 return{
  init:function(b,rings){src=typeof b==='string'?JSON.parse(b):b;D=rings.map(ring)},
  style:function(s){ST=s},
  warm:function(k){geo(k);if(TONE[k])side(k)},
  /* z: масштаб; x,y: левый верхний угол в пикселях мира; w,h: размер; q: плотность экрана; far: черновая картинка */
  draw:function(c,z,x,y,w,h,q,far){
   var k=256*Math.pow(2,z),x0=(x-8)/k,y0=(y-8)/k,x1=(x+w+8)/k,y1=(y+h+8)/k;
   /* цепочка точек целиком за одним краем плитки заменяется отрезком: внутри плитки это ничего не меняет */
   function path(g,close,tol,c){
    var b=g.b,p=g.p,n=p.length,X,Y,dx,dy,o,m,U,V,pend=0;if(b[0]>x1||b[2]<x0||b[1]>y1||b[3]<y0)return 0;
    var lx=p[0]*k-x,ly=p[1]*k-y,R=w+8,B=h+8;c.moveTo(lx,ly);m=(lx<-8?1:lx>R?2:0)|(ly<-8?4:ly>B?8:0);
    for(var i=2;i<n;i+=2){X=p[i]*k-x;Y=p[i+1]*k-y;dx=X-lx;dy=Y-ly;if(dx*dx+dy*dy<tol&&i<n-2)continue;lx=X;ly=Y;
     o=(X<-8?1:X>R?2:0)|(Y<-8?4:Y>B?8:0);if(m&o){m&=o;U=X;V=Y;pend=1;continue}
     if(pend){c.lineTo(U,V);pend=0;m=(U<-8?1:U>R?2:0)|(V<-8?4:V>B?8:0);if(m&o){m&=o;U=X;V=Y;pend=1;continue}}
     c.lineTo(X,Y);m=o}
    if(pend)c.lineTo(U,V);if(close)c.closePath();return 1}
   c.setTransform(q,0,0,q,0,0);c.globalAlpha=1;c.lineCap=c.lineJoin='round';c.fillStyle=SEA;c.fillRect(0,0,w,h);
   FILL.forEach(function(f){var n=0;c.beginPath();geo(f[0]).forEach(function(g){n+=path(g,1,2.2,c)});if(n){c.fillStyle=f[1];c.fill('evenodd')}});
   if(ST&&ST.d)ST.d.forEach(function(s){c.beginPath();if(path(D[s[0]],1,.04,c)){c.globalAlpha=s[2];c.fillStyle=s[1];c.fill('evenodd')}});c.globalAlpha=1;
   if(!ST||ST.roads)ROAD.forEach(function(f){if(z<f[1]||far&&f[1]>12)return;var a=geo(f[0]);c.lineWidth=f[2](z);
    groups(f[0]).forEach(function(g){var n=0;c.strokeStyle=g.c;c.beginPath();for(var i=0;i<g.i.length;i++){n+=path(a[g.i[i]],0,2.2,c);if(n>300){c.stroke();c.beginPath();n=0}}if(n)c.stroke()})});
  }}
}
/* soft: плитки рисует процессор, а не видеокарта. На компьютере иначе встроенная графика занята плитками и кадры зума запаздывают на 40-80 мс */
function thread(make){
 var P=make(),o,soft;
 self.onmessage=function(e){var m=e.data;
  if(m.base){soft=m.soft;P.init(m.base,m.rings);postMessage({ok:!!new OffscreenCanvas(1,1).getContext('2d')})}
  else if(m.warm)P.warm(m.warm);
  else if('style' in m)P.style(m.style);
  else{if(!o||o.width!==m.pw||o.height!==m.ph)o=new OffscreenCanvas(m.pw,m.ph);P.draw(o.getContext('2d',{alpha:false,willReadFrequently:soft}),m.z,m.x,m.y,m.pw/m.q,m.ph/m.q,m.q,m.far);var b=o.transferToImageBitmap();postMessage({id:m.id,b:b},[b])}
 }}
var BB=L.latLngBounds([39.2,21.4],[41.6,24.9]);
var Tiles=L.Layer.extend({
 initialize:function(o){L.setOptions(this,o);this.lv=[];this.jobs={};this.busy=0;this.id=0;this.q=L.Browser.retina?2:1;this.S=HOVER?512:256;this.key=''},
 onAdd:function(m){
  var s=this;this.el=L.DomUtil.create('div','',this.getPane());
  this.back=[[9.4,BB],[12.3,L.latLngBounds([40.42,22.72],[40.78,23.16])]].map(function(a){
   var p=m.project(a[1].getNorthWest(),a[0]).floor(),e=m.project(a[1].getSouthEast(),a[0]).ceil();
   return{z:a[0],o:p,el:L.DomUtil.create('div','leaflet-zoom-animated',s.el),w:e.x-p.x,h:e.y-p.y}});
  var kill=function(){(s.ws||[]).forEach(function(w){w.terminate()});s.ws=null},tm;
  /* поток недоступен (старый браузер, запрет сайта): рисуем здесь же, по одной плитке за кадр */
  var B=Promise.resolve(DB.basemap),no=function(){};
  var fail=function(){if(s.P)return;clearTimeout(tm);kill();s.P=painter();B.then(function(b){s.P.init(b,s.rings());if(s.st)s.P.style(s.st);s.jobs={};s.busy=0;s.ready=1;if(s.st)s.redo()},no)};
  try{
   var u=URL.createObjectURL(new Blob(['('+thread+')('+painter+')'],{type:'text/javascript'})),up=0;s.ws=[];
   B.then(function(b){if(!s.ws)return;tm=setTimeout(fail,8000);var g=s.rings();s.ws.forEach(function(w){w.postMessage({base:b,rings:g,soft:HOVER})})},no);
   for(var i=0;i<((navigator.hardwareConcurrency||2)>3?2:1);i++){
    var w=new Worker(u);s.ws.push(w);w.onerror=function(e){if(e.preventDefault)e.preventDefault();fail()};
    w.onmessage=function(e){var d=e.data;if(!('ok' in d))return s.done(d.id,d.b);if(!d.ok)return fail();
     if(++up===s.ws.length){clearTimeout(tm);URL.revokeObjectURL(u)}s.ready=up;s.pump();var me=this;setTimeout(function(){if(s.ws){me.postMessage({warm:'r4'});me.postMessage({warm:'r5'})}},900)}}
  }catch(e){fail()}
 },
 rings:function(){return DB.districts.map(function(d){return d.ring})},
 getEvents:function(){return{zoom:this.zoom,viewreset:this.place,move:this.move,moveend:this.end,zoomanim:this.anim}},
 /* где должна стоять картинка, нарисованная для своего масштаба */
 place:function(c,z){
  var m=this._map,o;if(z===undefined){c=m.getCenter();z=m.getZoom()}o=m._getNewPixelOrigin(c,z);
  this.back.concat(this.lv).forEach(function(l){var k=Math.pow(2,z-l.z),p=l.o.multiplyBy(k).subtract(o);if(k===1)p=p.round();L.DomUtil.setTransform(l.el,p,k)})},
 zoom:function(){this.place();var s=this;clearTimeout(this.tz);if(!run.on)this.tz=setTimeout(function(){s.want(s._map.getCenter(),s._map.getZoom())},120)},
 move:function(){if(!this.lv.length||this._map.getZoom()!==this.top().z)return;var c=this._map._getMapPanePos();if(this.at&&this.at.distanceTo(c)<60)return;this.at=c;this.want(this._map.getCenter(),this._map.getZoom())},
 end:function(){clearTimeout(this.tz);this.place();this.want(this._map.getCenter(),this._map.getZoom())},
 anim:function(e){this.place(e.center,e.zoom);this.want(e.center,e.zoom)},
 top:function(){return this.lv[this.lv.length-1]},
 /* какие плитки нужны, чтобы показать центр c на масштабе z */
 want:function(c,z,fresh){
  var m=this._map,S=this.S,l=this.top(),s=this;
  if(!l||l.z!==z||fresh){
   l={z:z,o:m._getNewPixelOrigin(c,z).round(),el:L.DomUtil.create('div','leaflet-zoom-animated',this.el),t:{},hold:!!fresh,at:performance.now()};l.el.style.visibility='hidden';this.lv.push(l);
   /* пустые и самые старые слои не копим */
   this.lv.slice(0,-1).forEach(function(x,i,a){if(!Object.keys(x.t).some(function(k){return x.t[k].on})||i<a.length-2)s.drop(x)});
   this.place();
  }
  var p=m.project(c,z),h=m.getSize().divideBy(2),r=S*.75,a=[],B=m.project(BB.getNorthWest(),z),E=m.project(BB.getSouthEast(),z);l.need=[];
  for(var j=Math.floor(Math.max(B.y,p.y-h.y-r)/S);j*S<Math.min(E.y,p.y+h.y+r);j++)for(var i=Math.floor(Math.max(B.x,p.x-h.x-r)/S);i*S<Math.min(E.x,p.x+h.x+r);i++){
   var k=i+'_'+j,x=i*S,y=j*S,v=x<p.x+h.x&&x+S>p.x-h.x&&y<p.y+h.y&&y+S>p.y-h.y;if(v)l.need.push(k);
   if(!l.t[k])a.push({k:k,x:x,y:y,l:l,n:(v?0:1e6)+Math.abs(x+S/2-p.x)+Math.abs(y+S/2-p.y)})}
  Object.keys(l.t).forEach(function(k){var t=l.t[k];if(t.x+S<p.x-h.x-2*S||t.x>p.x+h.x+2*S||t.y+S<p.y-h.y-2*S||t.y>p.y+h.y+2*S){s.free(t);delete l.t[k]}});
  this.line=a.sort(function(a,b){return a.n-b.n});this.show();this.pump();
 },
 free:function(t){if(t.el){t.el.remove();t.el.width=t.el.height=0;t.el=0}t.off=1},
 drop:function(l){var s=this;Object.keys(l.t).forEach(function(k){s.free(l.t[k])});l.t={};l.el.remove();this.lv=this.lv.filter(function(x){return x!==l})},
 pump:function(){
  if(!this.ready)return;var s=this;
  while(this.busy<(this.ws?3*this.ready:1)){
   var t=this.line&&this.line.shift();
   if(!t){if(this.bq&&this.bq.length){t=this.bq.shift();this.send({b:t,z:t.z,x:t.o.x,y:t.o.y,pw:t.w,ph:t.h,q:1,far:1});continue}return}
   if(t.l.t[t.k]||this.lv.indexOf(t.l)<0)continue;t.l.t[t.k]=t;
   var n=Math.round(this.S*this.q)+2,g=1/this.q; /* запас в один пиксель вокруг, чтобы между плитками не было щелей */
   this.send({t:t,z:t.l.z,x:t.x-g,y:t.y-g,pw:n,ph:n,q:this.q});
  }},
 send:function(j){
  var s=this,id=++this.id;this.jobs[id]=j;this.busy++;
  if(this.ws)this.ws[id%this.ready].postMessage({id:id,z:j.z,x:j.x,y:j.y,pw:j.pw,ph:j.ph,q:j.q,far:j.far});
  else requestAnimationFrame(function(){if(s.jobs[id]!==j)return;var c=document.createElement('canvas');c.width=j.pw;c.height=j.ph;s.P.draw(c.getContext('2d',{alpha:false}),j.z,j.x,j.y,j.pw/j.q,j.ph/j.q,j.q,j.far);s.done(id,c)})},
 done:function(id,b){
  var j=this.jobs[id],c=b;delete this.jobs[id];if(!j)return;this.busy--;
  if(j.t&&(j.t.off||this.lv.indexOf(j.t.l)<0)){b.close&&b.close();return this.pump()}
  if(this.ws){c=document.createElement('canvas');c.width=j.pw;c.height=j.ph;c.getContext('bitmaprenderer',{alpha:false}).transferFromImageBitmap(b)}
  c.style.width=j.pw/j.q+'px';c.style.height=j.ph/j.q+'px';
  if(j.b){j.b.el.textContent='';j.b.el.appendChild(c)}
  else{var t=j.t;c.style.left=j.x-t.l.o.x+'px';c.style.top=j.y-t.l.o.y+'px';t.el=c;t.on=1;t.l.el.appendChild(c);this.show()}
  this.pump()},
 /* новый слой виден сразу, а при смене цветов только целиком; старые убираем, когда новый закрыл экран */
 show:function(){
  var l=this.top();if(!l||this._map._animatingZoom)return;
  var full=l.need.every(function(k){return l.t[k]&&l.t[k].on}),s=this;
  if(full||!l.hold||performance.now()-l.at>600)l.el.style.visibility='';
  if(full){l.hold=false;this.lv.slice(0,-1).forEach(function(x){s.drop(x)})}},
 /* цвета районов; если ничего не поменялось, не перерисовываем */
 paint:function(st){var k=JSON.stringify(st);if(k===this.key)return;var first=!this.key;this.key=k;this.st=st;if(this.ws)this.ws.forEach(function(w){w.postMessage({style:st})});else if(this.P)this.P.style(st);if(first)this.bq=this.back.slice();else this.redo()},
 redo:function(){this.bq=this.back.slice();if(this.lv.length)this.want(this._map.getCenter(),this._map.getZoom(),1);else this.pump()}
});
/* Все линии карты на одном холсте поверх плиток: границы районов, метро, выделение. Граница двух районов хранится один раз, готовой фигурой в точках масштаба 15.
   Во время зума холст растягивается вместе с картой и рисуется заново, как только толщина линий заметно изменилась */
var Edges=L.Layer.extend({
 onAdd:function(m){
  var own={},g,A=this.A=[],O=this.O=m.project(m.getCenter(),15)._round(),
   R=base.rings().map(function(r){var a=r.map(function(l){return m.project(l,15)._subtract(O)});if(!a[0].equals(a[a.length-1]))a.push(a[0]);return a}),
   each=function(f){R.forEach(function(a,n){for(var i=1;i<a.length;i++){var u=a[i-1].x+' '+a[i-1].y,v=a[i].x+' '+a[i].y;if(u!==v)f(a[i-1],a[i],n,u<v?u+v:v+u)}})};
  each(function(a,b,n,k){(own[k]=own[k]||[]).push(n)});
  each(function(a,b,n,k){var o=own[k];if(o[0]!==n)return g=0;if(!g||g.o[0]!==n||g.o[1]!==o[1]){A.push(g={o:o,p:new Path2D(),b:L.bounds([a])});g.p.moveTo(a.x,a.y)}g.p.lineTo(b.x,b.y);g.b.extend(b)});
  this.F=R.map(function(a){var p=new Path2D();a.forEach(function(q){p.lineTo(q.x,q.y)});p.closePath();return p});
  var M=this.M=new Path2D(),at={};MS.forEach(function(p){at[p[2]]=m.project([p[0],p[1]],15)._subtract(O)});ML.forEach(function(l){l.forEach(function(n,i){M[i?'lineTo':'moveTo'](at[n].x,at[n].y)})});
  this.el=L.DomUtil.create('canvas','leaflet-zoom-animated',this.getPane())},
 getEvents:function(){return{zoom:this.zoom,viewreset:this.fit,zoomend:this.fit,resize:this.fit,move:function(){if(!zooming()&&this.at&&this.at.distanceTo(this._map._getMapPanePos())>this.pad-40)this.fit()}}},
 paint:function(st){var al=this.al=[];(st.d||[]).forEach(function(s){al[s[0]]=s[3]})},
 /* s выбранный район, h район под курсором, c сравнение, f цвет заливки выбранного */
 mark:function(m){this.m=m;this.fit()},
 /* запас по краям: в покое для сдвига, во время щипка только на растягивание между двумя рисунками */
 fit:function(){
  var m=this._map,z=this.z=m.getZoom(),s=m.getSize(),P=this.pad=zooming()&&!HOVER?Math.ceil(Math.max(s.x,s.y)*.06):128,t=m.containerPointToLayerPoint([-P,-P]),k=Math.pow(2,z-15),q=Math.min(2,window.devicePixelRatio||1),
   w=Math.round((s.x+2*P)*q),h=Math.round((s.y+2*P)*q),e=this.el,c=e.getContext('2d'),al=this.al||[],m0=this.m||{},F=this.F,o;
  this.at=m._getMapPanePos().clone();this.o=m.getPixelOrigin().add(t);o=this.O.multiplyBy(k)._subtract(this.o);
  L.DomUtil.setTransform(e,t,1);var key=[z,o.x,o.y,w,h,al,m0.s,m0.h,m0.c,m0.f].join();if(key===this.key)return;this.key=key; /* тот же вид второй раз не рисуем */
  if(e.width!==w||e.height!==h){e.width=w;e.height=h;e.style.width=w/q+'px';e.style.height=h/q+'px'}
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);if(!al.length)return;
  c.setTransform(q*k,0,0,q*k,q*o.x,q*o.y);c.lineJoin=c.lineCap='round';var v=L.bounds([-o.x/k,-o.y/k],[(s.x+2*P-o.x)/k,(s.y+2*P-o.y)/k]);
  var line=function(p,w,ink,dash){c.strokeStyle=ink;c.lineWidth=w/k;c.setLineDash(dash?[5/k,4/k]:[]);c.stroke(p)},own=function(i){return i>=0&&(i===m0.s||i===m0.h)};
  /* под контуром выделения белой границы нет, иначе она выглядывает из-под него */
  this.A.forEach(function(g){if(g.b.intersects(v)&&!own(g.o[0])&&!own(g.o[1])){c.globalAlpha=Math.max(al[g.o[0]]||0,al[g.o[1]]||0);line(g.p,1.7,'#fff')}});
  /* выбранный район чуть плотнее, но улицы под заливкой остаются видны */
  if(m0.f&&F[m0.s]){c.globalAlpha=.24;c.fillStyle=m0.f;c.fill(F[m0.s])}
  c.globalAlpha=1;var mw=2.2*grow(z,12,14,.68);line(this.M,mw+((window.devicePixelRatio||1)%1?2.7:2),'#fff');line(this.M,mw,'#191919');
  (m0.c||[]).forEach(function(i){if(F[i]&&!own(i))line(F[i],1.6,INK,1)});if(F[m0.h])line(F[m0.h],2.4,INK);if(F[m0.s])line(F[m0.s],2.7,INK)},
 zoom:function(){var m=this._map,d=m.getZoom()-this.z,k=Math.pow(2,d);if(!(Math.abs(d)<.2))this.fit();else L.DomUtil.setTransform(this.el,this.o.multiplyBy(k)._subtract(m.getPixelOrigin()),k)}
});
/* плавный зум колесом, кнопками и двойным щелчком: масштаб догоняет цель как на пружине без отскока, разгон и торможение без рывков.
   Точка под курсором стоит на месте; nudge() по пути сдвигает карту меньше чем на точку, чтобы она остановилась сразу на целых точках экрана */
var run={};
function halt(){if(!run.on)return;cancelAnimationFrame(run.on);stay(map.getCenter(),map.getZoom())}
/* конец зума: всё снова встаёт на целые точки экрана */
function stay(c,z){run.on=0;map._move(c,z,{pinch:true});map._moveEnd(true)}
function zooming(){return run.on||map.touchZoom&&map.touchZoom._zooming}
function glide(dz,pt){
 var z=map.getZoom(),far=function(v){return Math.max(map.getMinZoom(),Math.min(map.getMaxZoom(),v))};
 if(!run.on){L.Map.prototype._stop.call(map);if(far(z+dz)===z)return;run={to:z,v:0};if(G.tip&&map.hasLayer(G.tip))map.removeLayer(G.tip);map._moveStart(true,false);run.on=requestAnimationFrame(glideStep)}
 run.f=run.e=run.ll&&pt.equals(run.pt)?nudge(z):L.point(0,0);if(!run.ll||!pt.equals(run.pt)){run.pt=pt;run.ll=map.containerPointToLatLng(pt)}
 run.to=far(run.to+dz);run.z=z;run.k=Math.abs(dz)<.3?32:16;clearTimeout(run.w);
 /* колесо остановилось: место остановки известно, начинаем рисовать для него плитки */
 run.w=setTimeout(function(){
  if(!run.on)return;var z=map.getZoom(),q=map.project(run.ll,run.to)._subtract(pt)._add(map._getMapPanePos());
  run.e=nudge(z);run.z=z;run.f=q.round()._subtract(q);base.want(glideTo(run.to),run.to)},90);
}
function nudge(z){return run.to===run.z?run.f:run.e.add(run.f.subtract(run.e)._multiplyBy((z-run.z)/(run.to-run.z)))}
function glideTo(z){var c=map.unproject(map.project(run.ll,z)._subtract(run.pt)._add(map.getSize().divideBy(2))._add(nudge(z)),z);return map._limitCenter(c,z,BB)}
function glideStep(t){
 var k=run.k,h=Math.max(0,Math.min(100,run.t?t-run.t:8))/1000,x=map.getZoom()-run.to,a=(run.v+k*x)*h,e=Math.exp(-k*h),z=run.to+(x+a)*e;run.t=t;run.v=(run.v-k*a)*e;if(Math.abs(z-run.to)<.001)z=run.to;
 if(z===run.to)return stay(glideTo(z),z);
 map._move(glideTo(z),z);run.on=requestAnimationFrame(glideStep);
}
function glideInit(){
 map._stop=function(){halt();return L.Map.prototype._stop.call(this)};
 /* во время зума положения не округляются до целых точек, иначе названия и линии дрожат */
 map._getNewPixelOrigin=function(c,z){var p=this.project(c,z)._subtract(this.getSize()._divideBy(2))._add(this._getMapPanePos());return zooming()?p:p._round()};
 map.latLngToLayerPoint=function(l){var p=this.project(L.latLng(l));return(zooming()?p:p._round())._subtract(this.getPixelOrigin())};
 L.Marker.include({update:function(){if(this._icon&&this._map){var p=this._map.latLngToLayerPoint(this._latlng);this._setPos(zooming()?p:p.round())}return this}});
 map.on('zoomstart zoomend',function(e){map.getContainer().classList.toggle('zm',e.type==='zoomstart')});
 map.options.zoomAnimation=false; /* после щипка карта сразу стоит на месте, без лишней четверти секунды */
 map.setZoom=function(z,o){if(o&&o.animate===false)return L.Map.prototype.setZoom.call(map,z,o);return map.zoomIn(z-map.getZoom())};
 map.zoomIn=function(d){glide(d==null?1:d,map.getSize().divideBy(2));return map};map.zoomOut=function(d){return map.zoomIn(-(d||1))};
 map.on('dblclick',function(e){glide(e.originalEvent.shiftKey?-1:1,e.containerPoint)});
 L.DomEvent.on(map.getContainer(),'wheel',function(e){
  var d=e.ctrlKey&&!e.deltaMode?-e.deltaY*.0144:-e.deltaY*(e.deltaMode===1?20:e.deltaMode===2?300:1)/200;L.DomEvent.preventDefault(e);if(d)glide(Math.max(-1,Math.min(1,d)),map.mouseEventToContainerPoint(e))});
}
var INK='#0f2f45',HOVER=!window.matchMedia||matchMedia('(hover:hover)').matches;
function init(){
 top();map=L.map('map',{zoomControl:false,minZoom:8,maxZoom:18,zoomSnap:HOVER?.5:0,scrollWheelZoom:false,doubleClickZoom:false,bounceAtZoomLimits:false,maxBounds:BB,maxBoundsViscosity:1});
 map.attributionControl.setPrefix('');L.control.zoom({position:'bottomright'}).addTo(map);
 glideInit();map.setView([40.6,22.95],11);minZ();
 [['base',150],['tiles',170],['edge',180],['lab',610]].forEach(function(p){map.createPane(p[0]).style.zIndex=p[1]});
 ['base','edge','lab'].forEach(function(p){map.getPane(p).style.pointerEvents='none'});
 base=new Tiles({pane:'base'}).addTo(map);edge=new Edges({pane:'edge'}).addTo(map);
 map.attributionControl.addAttribution(C.tilesAttribution||'&copy; OpenStreetMap');map.attributionControl.addAttribution('Overture Maps');
 if(C.tiles&&/^http/.test(location.protocol)){var ok=0,tl=L.tileLayer(C.tiles,{pane:'tiles',className:'tiles',maxZoom:19,referrerPolicy:'strict-origin-when-cross-origin'});tl.on('tileload',function(){if(!ok++){G.tiles=true;paint()}});var bad=0;tl.on('tileerror',function(){if(++bad>6&&!ok)map.removeLayer(tl)});tl.addTo(map)}
 G.ord=DB.districts.slice().sort(function(a,b){return area(b)-area(a)});
 G.ord.forEach(function(d){dl[d.id]=L.latLngBounds(d.ring)});
 /* компас: карта не поворачивается, это знак севера */
 map.getContainer().insertAdjacentHTML('beforeend','<svg class="north" viewBox="0 0 38 62" aria-hidden="true"><g><text x="19" y="11"></text><circle cx="19" cy="42" r="13"/><path d="M19 16V60M19 16 26.5 52.6 19 47Z"/></g></svg>');
 var nn=$('.north');nn.insertBefore(nn.firstChild.cloneNode(true),nn.firstChild);
 map.on('popupopen popupclose',function(e){var on=e.type==='popupopen';map.getContainer().classList.toggle('pp',on);if(!on&&e.popup===G.pop&&S.o&&!inside()){S.o=0;pinOn();unhist()}});
 labInit();metroInit();pins=L.layerGroup().addTo(map);
 map.on('click',function(e){var d=over(e);if(d)pick(d.id,1)});
 if(HOVER)map.on('mousemove',function(e){if(!run.on)hover(map.dragging.moving()?null:over(e),e.latlng)}).on('mouseout',function(){hover(null)});
 var hid;document.addEventListener('visibilitychange',function(){if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>60000)base.redo()}); /* после сна видеокарта могла забыть картинки */
 map.on('zoomend',function(){cancelAnimationFrame(G.raf);G.raf=requestAnimationFrame(function(){labels();metro()})});
 var o0=S.mode==='agency'&&byId(H.get('o'));if(S.d&&S.mode==='city')pick(S.d,0,1);else{S.mode==='city'?fit():fitObj();render();if(o0&&o0.lat){map.setView([o0.lat,o0.lon],15,{animate:false});openObj(o0,1)}}
 var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){map.invalidateSize();minZ();var m=inside(),o=S.o&&byId(S.o);if(G.sm!==m){G.sm=m;if(o){if(m){S.o=0;map.closePopup();S.o=o.id}else side(0);openObj(o,1)}}else if(o&&m)seePin(o)},120)});G.sm=inside();
}
/* дальше этого масштаба на экран попал бы край данных */
function minZ(){map.setMinZoom(Math.max(8,map.getBoundsZoom(BB,true)))}
function fit(){var a=DB.districts.filter(match);if(!a.length)return;if(S.group||S.q)return fitD(a);
 /* весь город: дальние районы вид не растягивают */
 a=a.filter(function(d){return['lagkadas','chalastra','mygdonia','kallithea','sindos-kalochori','chortiatis-asvestochori','peraia','neoi-epivates'].indexOf(d.id)<0});if($('#map').clientWidth<600)a=a.filter(function(d){return['thermi','panorama','efkarpia','pefka'].indexOf(d.id)<0});
 var b=L.latLngBounds([]);a.forEach(function(d){area(d)>.0012?b.extend(d.label):b.extend(dl[d.id])});map.fitBounds(b,{paddingTopLeft:[16,16],paddingBottomRight:[16,small()?40:16],animate:false})}
/* районы (один из списка или весь регион): показать целиком и по возможности так, чтобы контур и подпись не попали под легенду, кнопки и компас.
   Пробуем места ближе к середине, потом чуть мельче; если нигде не выходит, просто по центру */
function fitD(a){
 legend(); /* размер легенды зависит от режима, а при открытии по ссылке она ещё пустая */
 var b=L.latLngBounds([]),n=small()?22:40,step=HOVER?.5:.1,sz=map.getSize(),o=map.getContainer().getBoundingClientRect(),
 bad=['.leg','.tab','.north','.leaflet-control-zoom'].map(function(q){var e=$(q),r=e&&e.getBoundingClientRect();return r&&r.width?[r.left-o.left-8,r.top-o.top-8,r.right-o.left+8,r.bottom-o.top+8]:0}).filter(Boolean),z0;
 a.forEach(function(d){b.extend(dl[d.id])});z0=Math.min(15,map.getBoundsZoom(b,false,L.point(2*n,2*n)));
 for(var z=z0;z>z0-1.05;z-=step){
  /* точки контуров не реже чем через 16 px и углы подписей; ближе 5 px друг к другу не повторяем */
  var P=[],seen={},put=function(q){var k=Math.round(q.x/5)+' '+Math.round(q.y/5);if(!seen[k]){seen[k]=1;P.push(q)}};
  a.forEach(function(d){var l=map.project(d.label,z),half=Math.min(70,4+3.6*d.name[lang].length);d.ring.forEach(function(q,i){q=map.project(q,z);var p=map.project(d.ring[i?i-1:d.ring.length-1],z),m=Math.ceil(p.distanceTo(q)/16);for(var k=0;k<m;k++)put(L.point(q.x+(p.x-q.x)*k/m,q.y+(p.y-q.y)*k/m))});if(a.length<9)[-1,-.5,0,.5,1].forEach(function(k){put(L.point(l.x+k*half,l.y-10));put(L.point(l.x+k*half,l.y+10))})});
  var B=L.bounds(P),w=sz.x-2*n-(B.max.x-B.min.x),h=sz.y-2*n-(B.max.y-B.min.y),best=0;if(w<0||h<0)continue;
  for(var i=0;i<=10;i++)for(var j=0;j<=10;j++){
   var x=n+w*i/10-B.min.x,y=n+h*j/10-B.min.y,far=Math.pow(w*(i/10-.5),2)+Math.pow(h*(j/10-.5),2);
   if((!best||far<best[0])&&!P.some(function(q){var X=q.x+x,Y=q.y+y;return bad.some(function(r){return X>r[0]&&X<r[2]&&Y>r[1]&&Y<r[3]})}))best=[far,x,y]}
  if(best)return map.setView(map.unproject(L.point(sz.x/2-best[1],sz.y/2-best[2]),z),z,{animate:false})}
 map.fitBounds(b,{padding:[40,40],maxZoom:15,animate:false})}
function fitObj(){var a=DB.listings.items.filter(function(o){return o.lat&&mObj(o)});if(a.length)map.fitBounds(L.latLngBounds(a.map(function(o){return[o.lat,o.lon]})),{paddingTopLeft:[40,40],paddingBottomRight:[40,56],maxZoom:15,animate:false})}
/* район под указателем */
function over(e){
 if(S.mode!=='city'||e.originalEvent&&e.originalEvent.target.closest&&e.originalEvent.target.closest('.leaflet-marker-icon,.leaflet-control,.leaflet-popup'))return null;
 var y=e.latlng.lat,x=e.latlng.lng;for(var i=G.ord.length-1;i>=0;i--){var d=G.ord[i],b=dl[d.id];if(y>=b.getSouth()&&y<=b.getNorth()&&x>=b.getWest()&&x<=b.getEast()&&within(d.ring,y,x))return d}return null}
function within(r,y,x){var v=false;for(var i=0,j=r.length-1;i<r.length;j=i++)if((r[i][0]>y)!==(r[j][0]>y)&&x<(r[j][1]-r[i][1])*(y-r[i][0])/(r[j][0]-r[i][0])+r[i][1])v=!v;return v}
function hover(d,ll){
 var id=d?d.id:'';
 if(!G.tip)G.tip=L.tooltip({opacity:1});
 if(id!==G.hov){G.hov=id;map.getContainer().style.cursor=id?'pointer':'';marks();if(id)G.tip.setContent('<b>'+esc(d.name[lang])+'</b><br>'+ttl()+': '+fmt(val(d),d)+(sqms(d)!=null?'<br>'+budSum()+': ≈ '+m2(sqms(d)):'')+(askOn()&&CR!=='off'?'<br><small>'+t().src+': '+esc(DB.stats.asking.source)+'</small>':''))}
 if(id&&!run.on){G.tip.setLatLng(ll);if(!map.hasLayer(G.tip))G.tip.addTo(map)}else if(map.hasLayer(G.tip))map.removeLayer(G.tip)}
function marks(){
 var d=DB.by[S.d],n=function(id){return S.mode==='city'?DB.districts.findIndex(function(d){return d.id===id}):-1};
 edge.mark({s:n(S.d),h:n(G.hov),c:S.cmp.map(n),f:d&&match(d)?color(val(d)):''})}
function paint(){
 var ix={};DB.districts.forEach(function(d,i){ix[d.id]=i});
 var st={roads:!G.tiles,d:S.mode==='city'?G.ord.map(function(d){var m=match(d);var c=color(val(d));return[ix[d.id],c,m?.76:.12,m?1:.5,+(RAMP.indexOf(c)>3)]}):null};base.paint(st);edge.paint(st);marks();
 labels();legend();
}
/* помещается ли подпись целиком внутрь района */
function fits(d,x,y,w,h){return[[-1,-1],[1,-1],[1,1],[-1,1]].every(function(c){var q=map.layerPointToLatLng([x+c[0]*w/2,y+c[1]*h/2]);return within(d.ring,q.lat,q.lng)})}
/* Подписи районов, один слой. Для каждой заранее посчитаны масштабы l.z: с какого помещается первая часть названия и с какого полное
   название столбиком. Поэтому подписи не накладываются и не мелькают. С бюджетом под названием стоит плашка с метрами, а издалека одна плашка */
var BIG=16,ruler,wide,OFF=[],TOFF=[[0,0],[0,20],[0,-20],[0,32]];
[0,8,-8,14,-14,20,-20,28,-28,36,-36].forEach(function(y){[0,10,-10,20,-20,30,-30,40,-40].forEach(function(x){OFF.push([x,y])})});OFF.sort(function(a,b){return Math.hypot(a[0]*1.3,a[1])-Math.hypot(b[0]*1.3,b[1])});
function half(n){var i=n.lastIndexOf(' ');return n.length<15||i<0?[n]:[n.slice(0,i),n.slice(i+1)]}
function names(n){var a=n.split(/ — |-/);return a[1]?[half(a[0]),a]:[half(n)]}
function labInit(){
 var add=function(o){o.el=L.DomUtil.create('div','dl',map.getPane('lab'));o.el.style.display='none';o.k=-1;o.o=OFF[0];o.w=map.project(o.ll,0);LB.push(o)};
 G.ord.forEach(function(d){
  var a=0,q=d.ring.map(function(p){return map.project(p,0)});q.forEach(function(p,i){var b=q[(i+1)%q.length];a+=p.x*b.y-b.x*p.y});add({d:d,ll:d.label,n:d.name,sq:Math.abs(a)/2})});
 TOWN.forEach(function(w){add({ll:w,n:{ru:w[2][0],el:w[2][1],en:w[2][2]}})});
 ruler=document.createElement('canvas').getContext('2d');wide={};
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){wide={};G.lm=G.lk=G.ls='';labels()});
 map.on('zoom viewreset',function(){showPins();labels(1)});map.on('moveend resize',under)}
/* подпись не печатается поверх компаса */
function under(){
 var o=map._getMapPanePos(),x=map.getSize().x-50-o.x,y=78-o.y;
 LB.forEach(function(l){if(l.k<0||!l.p)return;var s=l.s[l.k],a=l.p.x+l.o[0],b=l.p.y+l.o[1],v=a+s.x>x&&a-s.x<x+42&&b-s.y<y&&b+s.y>y-68?'hidden':'';if(l.v!==v)l.el.style.visibility=l.v=v})}
function labPlan(){
 var B=bud(),T=t(),n=0,k=lang+S.d+'|'+B+(B?S.metric+S.fin:'');if(G.lm===k)return;G.lm=k;
 LB.forEach(function(l){var m=B&&l.d?sqms(l.d):null;l.m=m==null?'':'<i>'+m2(m)+'</i>';n=Math.max(n,m==null?0:nf(m).length)});
 k=lang+S.d+'|'+n;if(G.lk===k)return;G.lk=k;
 if(G.ls!==lang+n){G.ls=lang+n;
  var font=getComputedStyle(LB[0].el).fontFamily,width=function(x,f){if(!wide[x]){ruler.font=f+' 12px '+font;wide[x]=ruler.measureText(x).width}return wide[x]},w=n?width('88.888'.slice(-n)+' '+T.sq,'600')/2+8:0;
  LB.forEach(function(l){var a=names(l.n[lang]),p=l.d&&w;l.full=a.length-1+(p?1:0);if(a.length<2)l.full=9;if(p)a.unshift([]);
   l.s=a.map(function(a){return{h:a.map(esc).join('<br>'),y:a.length*7+(p?a.length?12:9:2),x:Math.max.apply(0,a.map(function(x){return width(x,'500')/2+4}).concat(p||0))}})})}
 /* выбранный район первым, дальше от больших к малым; города для дальнего вида считаются отдельно */
 var A=G.la=LB.filter(function(l){return l.d}).sort(function(a,b){return(b.d.id===S.d)-(a.d.id===S.d)||LB.indexOf(a)-LB.indexOf(b)});G.lb=LB.filter(function(l){return!l.d});
 /* до какого масштаба вид p подписи a задевает вид q подписи b; 0, если b в это время ещё не видна */
 function clash(a,p,b,q,m){var u=a.s[p],v=b.s[q],g=Math.min(Math.log((u.x+v.x+m)/Math.max(1e-9,Math.abs(a.w.x-b.w.x))),Math.log((u.y+v.y+m)/Math.max(1e-9,Math.abs(a.w.y-b.w.y))))/Math.LN2;return g>b.z[q]?g:0}
 [A,G.lb].forEach(function(A){
  /* место занимают по очереди: сначала короткие виды всех, потом длинные; с бюджетом у больших районов название важнее, чем плашки соседей */
  var q=[],big=function(i){return n&&i<BIG};
  [0,1,2].forEach(function(k){A.forEach(function(l,i){if(l.s[k]&&!(k===1&&big(i)))q.push([l,k]);if(!k&&l.s[1]&&big(i))q.push([l,1])})});
  q.forEach(function(a,i){var l=a[0],k=a[1],z=k?l.z[k-1]:0;if(k===l.full)z=Math.max(z,Math.log(5*l.s[k].x*l.s[k].y/l.sq)/Math.LN2/2);if(!k)l.z=[];
   for(var j=0;j<i;j++)if(q[j][0]!==l)z=Math.max(z,clash(l,k,q[j][0],q[j][1],k?3:1));l.z[k]=z})})}
/* live: карта прямо сейчас меняет размер, подписи не сдвигаются вбок, только сокращаются и раскрываются */
function labels(live){
 labPlan();
 var z=map.getZoom(),city=S.mode==='city',near=city||z>=12,A=near?G.la:G.lb,st=[],ln=st,pt=function(a){return map.latLngToLayerPoint(a)},
  pin=(S.pinBox||[]).map(function(b){var p=pt([b[0],b[1]]);return[p.x-b[2],p.y-13,p.x+b[2],p.y+13]});
 if(city&&z>=12)st=MS.map(function(p){var q=pt([p[0],p[1]]);return[q.x-5,q.y-5,q.x+5,q.y+5]});
 /* вблизи подпись по возможности сходит и с самой линии метро: точки вдоль неё через 7 px */
 if(city&&!live){ln=st.slice();if(z>=13)ML.forEach(function(L){L.map(function(n){var m=MS.find(function(m){return m[2]===n});return pt([m[0],m[1]])}).forEach(function(b,i,a){if(i)for(var p=a[i-1],n=Math.ceil(p.distanceTo(b)/7),j=1;j<n;j++){var x=p.x+(b.x-p.x)*j/n,y=p.y+(b.y-p.y)*j/n;ln.push([x-2,y-2,x+2,y+2])}})})}
 function hit(a,r,m){for(var i=0;i<a.length;i++){var b=a[i];if(b&&r[0]-m<b[2]&&r[2]+m>b[0]&&r[1]-m<b[3]&&r[3]+m>b[1])return true}return false}
 function at(l,k,o){var s=l.s[k];return[l.p.x-s.x+o[0],l.p.y-s.y+o[1],l.p.x+s.x+o[0],l.p.y+s.y+o[1]]}
 (near?G.lb:G.la).forEach(function(l){l.k=-1});
 A=A.filter(function(l){l.k=l.z.filter(function(v){return z>=v}).length-1;l.p=pt(l.ll);return l.k>=0});
 var box;function lay(keep){box=A.map(function(l){if(!keep)l.o=OFF[0];return at(l,l.k,l.o)})}
 lay(live);
 if(live&&A.some(function(l,i){return(l.o[0]||l.o[1])&&hit(box.slice(0,i).concat(box.slice(i+1)),box[i],0)}))lay();
 A.forEach(function(l,i){
  var me=box[i];if(!hit(pin,me,0)&&(live||!hit(ln,me,0)))return;box[i]=null;
  var look=function(k,free){return(live?[l.o]:l.d?OFF:TOFF).find(function(o){var r=at(l,k,o);return!hit(pin,r,0)&&!(free&&hit(free,r,0))&&!hit(box,r,1)&&(live||!l.d||o===OFF[0]||fits(l.d,l.p.x+o[0],l.p.y+o[1],0,0))})},
   any=function(){return look(l.k,ln)||look(l.k,st)||look(l.k)},o=any();while(!o&&l.k){l.k--;o=any()}
  if(o){l.o=o;box[i]=at(l,l.k,o)}else l.k=-1});
 LB.forEach(function(l){
  if(l.k<0){if(l.c){l.c='';l.el.style.display='none'}return}
  var d=l.d,s=l.s[l.k],c='dl'+(!d||!city?'':!match(d)?' dim':color(val(d))===RAMP[5]&&fits(d,l.p.x+l.o[0],l.p.y+l.o[1],s.x*2-6,s.y*2-6)?' inv':'');
  if(l.c!==c){if(!l.c)l.el.style.display='';l.el.className=l.c=c}
  var h=s.h+(s.h&&l.m?'<br>':'')+l.m;if(l.t!==h)l.el.innerHTML=l.t=h;
  L.DomUtil.setTransform(l.el,new L.Point(l.p.x+l.o[0],l.p.y+l.o[1]))});
 if(!live)under()}
var TOWN=[[40.638,22.944,['Салоники','Θεσσαλονίκη','Thessaloniki']],[40.75,23.066,['Лангадас','Λαγκαδάς','Lagkadas']],[40.503,22.928,['Перея','Περαία','Peraia']],[40.427,22.929,['Эпаноми','Επανομή','Epanomi']],[40.312,23.063,['Неа Калликратия','Νέα Καλλικράτεια','Nea Kallikrateia']],[40.24,23.285,['Неа Муданья','Νέα Μουδανιά','Nea Moudania']],[40.378,23.442,['Полигирос','Πολύγυρος','Polygyros']],[40.223,23.669,['Никити','Νικήτη','Nikiti']],[40.048,23.415,['Кассандрия','Κασσάνδρεια','Kassandreia']],[39.988,23.612,['Пефкохори','Πευκοχώρι','Pefkochori']]];
function area(d){if(d._a)return d._a;var b=L.latLngBounds(d.ring);return d._a=(b.getNorth()-b.getSouth())*(b.getEast()-b.getWest())}
function askAttr(){if(!DB.stats.asking||CR==='off')return;var h=t().avg+': '+askLink();if(G.attr===h)return;if(G.attr)map.attributionControl.removeAttribution(G.attr);map.attributionControl.addAttribution(G.attr=h)}
/* закладка легенды: у свёрнутой видна полоска её цветов */
function legTab(){var b=$('.ltab'),o=!$('#app').dataset.legend,c=S.mode==='city'?RAMP:['#b6a48e'],n=c.length;b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',b.title=o?t().hideL:t().showL);
 b.firstChild.style.background='linear-gradient(90deg,'+c.map(function(x,i){return x+' '+100*i/n+'%,'+x+' '+100*(i+1)/n+'%'}).join()+')'}
function legend(){
 askAttr();legTab();
 var l=$('.legend');if(S.mode!=='city')return put(l,'<div><i style="background:#b6a48e"></i>'+t().buyD+'</div><div><i class="o"></i>'+t().rentD+'</div>');
 var T=t(),B=bud(),b=brk(),u=B?'\u00a0'+T.sq:S.metric==='sale'||S.metric==='rent'?'':' %',f=function(n){return B?nf(Math.round(B/n)):nf(n,n%1?1:0)};
 /* с бюджетом те же цвета, но в метрах: чем дороже район, тем меньше метров */
 put(l,'<b>'+(B?T.budT+budSum():T[MK[S.metric]]+(S.metric==='sale'?', '+(isReg()?T.rd.s:T[S.fin]).toLowerCase():''))+'</b>'+RAMP.map(function(c,i){return'<div><i style="background:'+c+'"></i>'+(i?i<5?B?f(b[i])+'–'+f(b[i-1])+u:f(b[i-1])+'–'+f(b[i])+u:(B?T.less:T.more)+' '+f(b[4])+u:(B?T.more:T.less)+' '+f(b[0])+u)+'</div>'}).join('')+(DB.districts.some(function(d){return val(d)==null})?'<div><i style="background:'+NOD+'"></i>'+T.nd+'</div>':'')+(askOn()&&CR!=='off'?'<p>'+T.src+': '+askLink()+', '+esc(DB.stats.asking.year)+'</p>':''));
}
/* значок дома перед числом, чтобы число объектов не читалось как цена */
var HOME='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 .9.6 5.7h1.6V11h2.7V7.7h2.2V11h2.7V5.7h1.6z"/></svg>';
function short(o){return o.price?'€\u00a0'+(o.deal==='rent'?nf(o.price):o.price>=1e6?nf(o.price/1e6,2)+'M':nf(o.price/1e3)+'k'):'€ –'}
/* Группы объектов посчитаны сразу для всех масштабов: идём от самого крупного вида к дальнему и объединяем две метки в тот момент,
   когда они сходятся. У каждой группы свой отрезок [от, до], где она видна, поэтому во время щипка считать уже нечего */
function groupPins(a,ag){
 var all=[],live=[],R=ag?52:46,add=function(o,k){
  var n=o.length,la=0,lo=0;o.forEach(function(x){la+=x.lat/n;lo+=x.lon/n});var p=map.project([la,lo],0);
  var c={o:o,la:la,lo:lo,x:p.x,y:p.y,w:(n>1?34+7.6*String(n).length:18+7.4*short(o[0]).length)*(ag?1:.86),city:!!o[0].city,to:k,from:0,k:0};all.push(c);return c},
 near=function(c){c.k=0;live.forEach(function(d){if(d!==c&&d.city===c.city){var k=meet(c,d);if(k>c.k){c.k=k;c.n=d}}})},
 meet=function(a,b){return Math.min(Math.max((a.w+b.w)/2+1,R)/Math.abs(a.x-b.x),R*.7/Math.abs(a.y-b.y))},k=1e9;
 live=a.map(function(o){return add([o],1e9)});live.forEach(near);
 for(;;){
  var A=null;live.forEach(function(c){if(c.k&&(!A||c.k>A.k))A=c});if(!A)break;
  var B=A.n;k=Math.min(k,A.k);A.from=B.from=k;var C=add(A.o.concat(B.o),k);live=live.filter(function(c){return c!==A&&c!==B});
  live.forEach(function(c){if(c.n===A||c.n===B)near(c)});near(C);live.forEach(function(c){if(c.city===C.city){var k=meet(c,C);if(k>c.k){c.k=k;c.n=C}}});live.push(C)}
 return all}
function drawPins(){
 var ag=S.mode==='agency',a=[];
 if(ag)a=DB.listings.items.filter(function(o){return o.lat&&mObj(o)});
 else if(DB.city)a=DB.city.filter(function(o){return S.metric!=='sale'&&S.metric!=='rent'||!o.deal||o.deal===S.metric}); /* объекты Vi.Estate только в своём режиме */
 pins.clearLayers();G.pins=groupPins(a,ag);showPins()}
function showPins(){
 var k=Math.pow(2,map.getZoom());S.pinBox=[];
 (G.pins||[]).forEach(function(c){var on=k>c.from&&k<=c.to;if(on)S.pinBox.push([c.la,c.lo,c.w/2]);if(on!==!!c.on){c.on=on;if(on)(c.m=c.m||pin(c)).addTo(pins);else pins.removeLayer(c.m)}});if(S.o||S.at||G.po)pinOn()}
function pin(c){
 var ag=S.mode==='agency',n=c.o.length,o=c.o[0];
 return L.marker([c.la,c.lo],{title:n>1?t().found+': '+n:price(o)+', '+meta(o),icon:L.divIcon({className:'pin'+(n>1?' c':'')+(ag?'':' city')+(n===1&&o.deal==='rent'&&ag?' r':''),html:String(n>1?HOME+n:short(o)),iconSize:null}),zIndexOffset:1000})
 .on('click',function(){if(n===1)return openObj(o);var b=L.latLngBounds(c.o.map(function(x){return[x.lat,x.lon]}));if(map.getZoom()<17&&b.getNorthEast().distanceTo(b.getSouthWest())>25)map.fitBounds(b,{padding:[70,70],maxZoom:17,animate:false});else openMany(c.o)})}
function pop(ll,o,f){G.pop=L.popup(o).setLatLng(ll).setContent(f());G.pop.f=f;G.pop.openOn(map)}
/* ценник открытого объекта должен быть на экране */
function seePin(o){var p=map.latLngToContainerPoint([o.lat,o.lon]),z=map.getSize();if(p.x<30||p.x>z.x-30||p.y<20||p.y>z.y-40)map.panTo([o.lat,o.lon],{animate:false})}
/* nav: открыт по ссылке или кнопкой «Назад», запись в истории уже есть */
function openObj(o,nav){
 var had=S.o;
 if(inside()){
  if(!had)G.lt=$('.side').scrollTop;S.o=o.id;side(0);pinOn();
  var see=function(){seePin(o)};off()?panel(true,see):see()}
 else{pop([o.lat,o.lon],{offset:[0,-8],maxWidth:270},function(){return obj(o,true)});S.o=o.id;pinOn()}
 hash(!nav&&!had)}
function closeObj(nav){
 if(!S.o)return;if(!inside())return map.closePopup();
 S.o=0;side(0);if(G.lt)$('.side').scrollTop=G.lt;pinOn();nav?hash():unhist()}
/* id: объект под курсором в списке; выбранный объект отмечен всегда. Объект внутри группы отмечает всю группу */
function pinOn(id){
 if(id!=null)G.ho=id;G.po=!!(S.o||S.at||G.ho);
 (G.pins||[]).forEach(function(c){var e=c.on&&c.m&&c.m._icon;if(!e)return;var has=function(x){return!!x&&c.o.some(function(o){return o.id===x})};e.classList.toggle('on',has(S.o)||!!S.at&&S.at.some(has));e.classList.toggle('hv',has(G.ho))})}
/* несколько объектов в одной точке: список справа или снизу показывает только их */
function openMany(a){map.closePopup();S.o=0;S.at=a.map(function(o){return o.id});S.limit=30;render(0);var l=$('#list'),go=function(){toTop(l,14)};if(small()&&off())panel(true,go);else go()}
/* станции метро: координаты, название */
/* названия станций по-русски и по-английски */
var MT={'Πανεπιστήμιο':['Панепистимио','Panepistimio'],'Σιντριβάνι':['Синтривани','Sintrivani'],'Αγίας Σοφίας':['Агиас Софиас','Agias Sofias'],'Βενιζέλου':['Венизелу','Venizelou'],'Δημοκρατίας':['Димократиас','Dimokratias'],'Νέος Σιδηροδρομικός Σταθμός':['Новый железнодорожный вокзал','New Railway Station'],'Φλέμινγκ':['Флеминг','Fleming'],'Ευκλείδης':['Эвклидис','Efklidis'],'Παπάφη':['Папафи','Papafi'],'Ανάληψη':['Аналипси','Analipsi'],'25ης Μαρτίου':['25 Марта','25 Martiou'],'Βούλγαρη':['Вулгари','Voulgari'],'Νέα Ελβετία':['Неа Эльветия','Nea Elvetia'],'Νομαρχία':['Номархия','Nomarchia'],'Αρετσού':['Аретсу','Aretsou'],'Καλαμαριά':['Каламарья','Kalamaria'],'Μίκρα':['Микра','Mikra'],'Νέα Κρήνη':['Неа Крини','Nea Krini']};
function stn(n){return esc(lang!=='el'&&MT[n]?MT[n][+(lang==='en')]:n)}
var MS=[[40.62628,22.96059,'Πανεπιστήμιο'],[40.6308,22.95419,'Σιντριβάνι'],[40.63469,22.94652,'Αγίας Σοφίας'],[40.63699,22.94213,'Βενιζέλου'],[40.64098,22.93445,'Δημοκρατίας'],[40.64396,22.92875,'Νέος Σιδηροδρομικός Σταθμός'],[40.61199,22.95734,'Φλέμινγκ'],[40.61583,22.96046,'Ευκλείδης'],[40.61971,22.96303,'Παπάφη'],[40.60621,22.95785,'Ανάληψη'],[40.60107,22.95853,'25ης Μαρτίου'],[40.59504,22.96068,'Βούλγαρη'],[40.59327,22.96886,'Νέα Ελβετία'],[40.59161,22.95713,'Νομαρχία'],[40.5784,22.95447,'Αρετσού'],[40.58472,22.95309,'Καλαμαριά'],[40.56761,22.96671,'Μίκρα'],[40.57194,22.96141,'Νέα Κρήνη']];
var ML=[['Νέος Σιδηροδρομικός Σταθμός','Δημοκρατίας','Βενιζέλου','Αγίας Σοφίας','Σιντριβάνι','Πανεπιστήμιο','Παπάφη','Ευκλείδης','Φλέμινγκ','Ανάληψη','25ης Μαρτίου','Βούλγαρη','Νέα Ελβετία'],['25ης Μαρτίου','Νομαρχία','Καλαμαριά','Αρετσού','Νέα Κρήνη','Μίκρα']];
/* официальный символ метро Салоник (Ελληνικό Μετρό, 2024), цвет фирменный */
var MU='<svg class="mu" viewBox="2.5 2.49 100 100.01" aria-hidden="true"><path d="M42.73,57.25c3.49,4.81,7.55,7.64,13.56,3.59,2.64-1.77,5.48-3.22,8.46-4.87.8-.45,1.8-.2,2.3.55,2.19,3.26,3.9,6.74,6.69,8.37,2.1,1.22,5.49.26,8.58-.19.87-.13,1.49-.87,1.49-1.74-.01-1.71.04-3.58-.7-3.98-10.79-5.9-11-13.95-6.19-23.94.65-1.36-.28-3.48-1.13-5.55-.45-1.1-1.87-1.43-2.77-.64-1.43,1.27-2.87,2.54-3.84,4.1-3.56,5.77-5.78,12.65-10.24,17.53-4.68,5.11-11.9,2.61-11.81-4.42,0-8.81,2.42-11.03,4.35-15.85,2-5.01,1.19-7.27-2.69-8.68-.77-.28-1.61,0-2.06.67-14.73,22.15-29.24,43.55-43.73,65.37-.45.67-.38,1.54.16,2.13.57.62,1.46.75,2.19.36,2.01-1.1,4.2-3.22,5.39-4.88,6.55-9.2,12.92-17.36,18.95-26.91,4.88-7.72,7.9-8.11,13.03-1.04ZM38.26,73.02c-.69,1.82-1.65,4.23-2.35,6.06h-.12c-.73-1.82-1.69-4.25-2.42-6.06h-1.77c-.37,2.83-.74,6.08-1.12,8.9h.01s1.64.01,1.64.01c.22-1.94.5-4.05.72-5.95h.12c.7,1.84,1.6,4.13,2.3,5.94h1.17c.65-1.79,1.5-4.13,2.16-5.96h.12c.23,1.91.49,4.03.72,5.97h1.67c-.2-1.68-.52-4.17-.74-5.9-.12-1.08-.25-1.96-.38-3.01h-1.75ZM48.44,74.47v-1.46h-5.78v8.93h5.82v-1.46h-4.11v-2.36h3.87v-1.38h-3.87v-2.26h4.07ZM52.51 81.92 54.25 81.92 54.25 74.53 57.05 74.53 57.05 72.99 49.69 72.99 49.69 74.53 52.5 74.53 52.5 81.92ZM64.61,76.91c1.78-4.28-3.52-4.07-6.26-3.91v8.95h1.71v-3.35h1.3c.72,1.07,1.56,2.26,2.29,3.33h2c-.85-1.18-1.86-2.59-2.72-3.79.73-.14,1.37-.61,1.68-1.24ZM62.89,76.63c-.52.85-1.95.56-2.83.61v-2.81c1.51-.21,3.85.14,2.83,2.2ZM70.67,82.08l.03.03c4.92.38,6.21-7.13,1.93-8.9-6.88-3.04-9.43,8.98-1.96,8.87ZM73.22,78.66c-.32,1.18-1.31,2-2.58,1.96h0c-2.72.11-3.5-3.57-2.07-5.39,2.3-2.62,5.8.55,4.65,3.43ZM52.5,2.49C24.93,2.49,2.5,24.92,2.5,52.49c0,7.36,1.59,14.34,4.46,20.65l3.29-4.81c-1.85-4.93-2.87-10.26-2.87-15.84C7.38,27.61,27.62,7.37,52.5,7.37s45.13,20.24,45.13,45.13-20.24,45.12-45.13,45.12c-13.53,0-25.7-5.98-33.98-15.46l-2.83,4.14c9.14,9.95,22.25,16.2,36.8,16.2,27.57,0,50-22.43,50-50S80.07,2.49,52.5,2.49Z"/></svg>';
function metroInit(){
 map.on('zoom',metro);G.ms=L.layerGroup();
 MS.forEach(function(p){L.marker([p[0],p[1]],{icon:L.divIcon({className:'mt',iconSize:[0,0]}),keyboard:false}).bindTooltip(function(){return'<span class="mr">'+MU+'<b>'+stn(p[2])+'</b></span>'},{opacity:1}).addTo(G.ms)});
}
/* плавно растёт от v до 1 между масштабами a и b */
function grow(z,a,b,v){return Math.max(0,Math.min(1,(z-a)/(b-a)))*(1-v)+v}
function metro(){
 var on=S.mode==='city',k=Math.round(25*grow(map.getZoom(),9,14,.2))/25;
 if(on&&G.mk!==k){G.mk=k;map.getPane('markerPane').style.setProperty('--m',k)}
 if(on!==map.hasLayer(G.ms))on?G.ms.addTo(map):map.removeLayer(G.ms);
}
function render(y){cancelAnimationFrame(G.raf);document.querySelectorAll('.north text').forEach(function(e){e.textContent={ru:'С',el:'Β'}[lang]||'N'});top();tabTxt();side(y);drawPins();paint();metro();cmpBar();var n=G.nav;G.nav=0;if(n===2)hash(1);else if(n===3)unhist();else hash()}
window.VIMAP={state:S,get tiles(){return base},get lines(){return edge},get map(){return map},pick:pick,setMode:setMode,get db(){return DB}};
})();
