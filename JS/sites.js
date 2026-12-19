/* Single source of truth for the twenty-six heritage sites.
   Loaded as a normal script (not fetch) so the site also works when a page is
   opened straight from disk with file://.
   Every page reads window.SITES: the cards on index.html, the site list in the
   booking form, and site.html?slug=<slug>.

   coords is where the site is, in decimal degrees, for the map on its page and
   for the directions button. They are the OpenStreetMap point of the building
   (or, for the two that OpenStreetMap has no point for, of the alley the
   Ministry of Tourism and Antiquities gives as the address), checked on
   December 17, 2026 against en.wikipedia.org's coordinates where it has them. */

window.SITES = [
  {
    slug: "al-hakim-mosque",
    governorate: "cairo",
    type: "mosque",
    name: { en: "Al-Hakim Mosque", ar: "مسجد الحاكم بأمر الله" },
    summary: {
      en: "Begun by the Fatimid Caliph Al-Aziz Billah in 380 AH/990 AD and completed by his son Al-Hakim bi-Amr Allah in 403 AH/1013 AD.",
      ar: "بدأ بناء المسجد في عهد الخليفة الفاطمي العزيز بالله عام 380 هـ / 990 م، واكتمل على يد ابنه الخليفة الحاكم بأمر الله عام 403 هـ / 1013 م."
    },
    history: {
      en: "The construction of the mosque began during the reign of the Fatimid Caliph Al-Aziz Billah in 380 AH/990 AD, and was completed by his son, Caliph Al-Hakim bi-Amr Allah, in 403 AH/1013 AD. It follows the layout of congregational mosques: it consists of a central open courtyard surrounded by four porticos, which are structural supports holding arches that support the wooden roof.",
      ar: "بدأ بناء المسجد في عهد الخليفة الفاطمي العزيز بالله في عام 380 هـ / 990 م، واكتمل على يد ابنه الخليفة الحاكم بأمر الله في عام 403 هـ / 1013 م. يتبع المسجد تصميم المساجد الجامعية، ويتكون من ساحة مركزية مفتوحة تحيط بها أربعة أروقة، وهي دعائم هيكلية تحمل أقواسًا تدعم السقف الخشبي."
    },
    image: "img/Landmark-1.jpeg",
    photos: [
      { src: "img/Landmark-1.jpeg", alt: { en: "Al-Hakim Mosque in Cairo", ar: "مسجد الحاكم بأمر الله في القاهرة" } }
    ,
      { src: "img/photos/al-hakim-mosque-2.jpg", alt: { en: "The courtyard of Al-Hakim Mosque", ar: "صحن مسجد الحاكم بأمر الله" },
        credit: { author: "Wael Mostafa", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Mosque_MG_0823.jpg" } }
    ],
    location: { en: "Al-Muizz li-Din Allah Street, Al-Jamaliya, Historic Cairo", ar: "شارع المعز لدين الله، الجمالية، القاهرة التاريخية" },
    mapQuery: "Al-Hakim Mosque Cairo",
    coords: { lat: 30.05451, lng: 31.264342 },
  },
  {
    slug: "saladin-citadel",
    governorate: "cairo",
    type: "citadel",
    name: { en: "Saladin Citadel", ar: "قلعة صلاح الدين" },
    summary: {
      en: "Built between 572 AH/1176 AD and 579 AH/1183 AD, and completed by Sultan Al-Kamil in 604 AH/1207 AD. It stayed the seat of power until the reign of Khedive Ismail.",
      ar: "بدأ صلاح الدين بناءها بين عامي 572 هـ / 1176 م و579 هـ / 1183 م، واكتملت على يد السلطان الكامل عام 604 هـ / 1207 م، وظلت مقر السلطة حتى عهد الخديوي إسماعيل."
    },
    history: {
      en: "Saladin began its construction between 572 AH/1176 AD and 579 AH/1183 AD, but it was not completed during his lifetime. It was completed by Sultan Al-Kamil ibn Al-Adil in 604 AH/1207 AD, and it remained the seat of power in Egypt until the reign of Khedive Ismail.",
      ar: "بدأ صلاح الدين بناءها بين عامي 572 هـ / 1176 م و 579 هـ / 1183 م، لكنها لم تكتمل خلال حياته. واكتمل بناؤها على يد السلطان الكامل بن العادل في عام 604 هـ / 1207 م، وظلت مقر السلطة في مصر حتى عهد الخديوي إسماعيل."
    },
    image: "img/Landmark-2.jpeg",
    photos: [
      { src: "img/Landmark-2.jpeg", alt: { en: "Saladin Citadel in Cairo", ar: "قلعة صلاح الدين في القاهرة" } }
    ,
      { src: "img/photos/saladin-citadel-2.jpg", alt: { en: "The walls of Saladin Citadel above Cairo", ar: "أسوار قلعة صلاح الدين فوق القاهرة" },
        credit: { author: "Ahmed Al.Badawy", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Flickr_-_HuTect_ShOts_-_Citadel_of_Salah_El.Din_and_Masjid_Muhammad_Ali_%D9%82%D9%84%D8%B9%D8%A9_%D8%B5%D9%84%D8%A7%D8%AD_%D8%A7%D9%84%D8%AF%D9%8A%D9%86_%D8%A7%D9%84%D8%A3%D9%8A%D9%88%D8%A8%D9%8A_%D9%88%D9%85%D8%B3%D8%AC%D8%AF_%D9%85%D8%AD%D9%85%D8%AF_%D8%B9%D9%84%D9%8A_-_Cairo_-_Egypt_-_17_04_2010_%284%29.jpg" } }
    ],
    location: { en: "Salah El-Din Citadel, Al-Qalaa, Cairo", ar: "قلعة صلاح الدين، القلعة، القاهرة" },
    mapQuery: "Saladin Citadel Cairo",
    coords: { lat: 30.0293, lng: 31.261583 },
    hours: {
      checked: "2026-12-15",
      daily: true,
      source: "https://www.egymonuments.com/locations/details/SalahElDin",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "08:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "08:00", lastEntry: "15:30" }
      ]
    },
    prices: {
      checked: "2026-12-15",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://www.egymonuments.com/locations/details/SalahElDin",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 550, student: 275 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 60, student: 30 }
      }
    }
  },
  {
    slug: "al-azhar-mosque",
    governorate: "cairo",
    type: "mosque",
    name: { en: "Al-Azhar Mosque", ar: "جامع الأزهر" },
    summary: {
      en: "Built by Jawhar al-Siqilli, where the first Friday prayer in Ramadan was held in 361 AH/972 AD. It was named after Lady Fatima al-Zahra.",
      ar: "بُني على يد جوهر الصقلي، وأقيمت فيه أول صلاة جمعة في رمضان عام 361 هـ / 972 م، وسُمي الأزهر نسبة إلى السيدة فاطمة الزهراء."
    },
    history: {
      en: "It was built by Jawhar al-Siqilli, and the first Friday prayer in Ramadan was held there in the year 361 AH/972 AD. It was named Al-Azhar after Lady Fatima al-Zahra. Its initial layout consisted of an open courtyard surrounded by three porticos. Renovations, additions and restorations continued during the Fatimid period and in the eras that followed.",
      ar: "بُني على يد جوهر الصقلي، وأقيمت فيه أول صلاة جمعة في رمضان في عام 361 هـ / 972 م. سُمي الأزهر نسبة إلى السيدة فاطمة الزهراء، وكان تصميمه الأولي يتكون من ساحة مفتوحة تحيط بها ثلاثة أروقة. استمرت عمليات الترميم والإضافات خلال الفترة الفاطمية وفي العصور التي تلتها."
    },
    image: "img/Landmark-3.jpeg",
    photos: [
      { src: "img/Landmark-3.jpeg", alt: { en: "Al-Azhar Mosque in Cairo", ar: "جامع الأزهر في القاهرة" } }
    ,
      { src: "img/photos/al-azhar-mosque-2.jpg", alt: { en: "The courtyard of Al-Azhar Mosque", ar: "صحن جامع الأزهر" },
        credit: { author: "Djehouty", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Al-Azhar_2019-11-02l.jpg" } }
    ],
    location: { en: "Al-Azhar Street, Al-Hussein, Cairo", ar: "شارع الأزهر، الحسين، القاهرة" },
    mapQuery: "Al-Azhar Mosque Cairo",
    coords: { lat: 30.045754, lng: 31.262678 },
  },
  {
    slug: "baybars-mosque",
    governorate: "cairo",
    type: "mosque",
    name: { en: "Sultan Al-Zahir Baybars Mosque", ar: "مسجد السلطان الظاهر بيبرس" },
    summary: {
      en: "One of the oldest mosques of the Mamluk era, begun by Al-Zahir Baybars Al-Bunduqdari in 665 AH/1266 AD on about three feddans.",
      ar: "من أقدم مساجد العصر المملوكي، بدأ بناؤه الظاهر بيبرس البندقداري عام 665 هـ / 1266 م على مساحة تقارب ثلاثة فدادين."
    },
    history: {
      en: "It is considered one of the oldest mosques of the Mamluk era. Its construction was begun by Al-Zahir Baybars Al-Bunduqdari (658-676 AH / 1260-1277 AD) on an area of approximately three feddans (12,600 square meters), in the year 665 AH / 1266 AD, and it continued to host religious rituals for a long period.",
      ar: "يُعتبر من أقدم مساجد العصر المملوكي. بدأ بناؤه على يد الظاهر بيبرس البندقداري (658-676 هـ / 1260-1277 م) على مساحة تقارب ثلاثة فدادين (12,600 متر مربع)، في عام 665 هـ / 1266 م، واستمر في استضافة الطقوس الدينية لفترة طويلة."
    },
    image: "img/Landmark-4.jpg",
    photos: [
      { src: "img/Landmark-4.jpg", alt: { en: "Sultan Al-Zahir Baybars Mosque in Cairo", ar: "مسجد السلطان الظاهر بيبرس في القاهرة" } }
    ,
      { src: "img/photos/baybars-mosque-2.jpg", alt: { en: "The stone facade of Sultan Al-Zahir Baybars Mosque", ar: "واجهة مسجد السلطان الظاهر بيبرس الحجرية" },
        credit: { author: "R Prazeres", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Al-Zahir_Baybars_Mosque_in_Cairo_DSCF4253.jpg" } }
    ],
    location: { en: "Al-Zaher Baybars Square, Abbassia, Cairo", ar: "ميدان الظاهر بيبرس، العباسية، القاهرة" },
    mapQuery: "Mosque of Al-Zahir Baybars Cairo",
    coords: { lat: 30.062371, lng: 31.263458 },
  },
  {
    slug: "gayer-anderson-museum",
    governorate: "cairo",
    type: "museum",
    name: { en: "Gayer-Anderson Museum", ar: "متحف جايير أندرسون" },
    summary: {
      en: "One of the most important Islamic monuments in Egypt. It was originally two separate Ottoman-era houses, built next to each other.",
      ar: "من أهم المعالم الإسلامية في مصر، وكان في الأصل منزلين منفصلين من العصر العثماني، بُنيا متجاورين."
    },
    history: {
      en: "The Gayer-Anderson Museum is one of the most important Islamic monuments in Egypt, distinguished by its oriental architectural design. The museum was originally composed of two separate houses, built during the Ottoman era, adjacent to each other.",
      ar: "يُعد متحف جايير أندرسون من أهم المعالم الإسلامية في مصر، ويتميز بتصميمه المعماري الشرقي. كان المتحف في الأصل مكونًا من منزلين منفصلين، بُنيا خلال العصر العثماني، متجاورين مع بعضهما البعض."
    },
    image: "img/Landmark-5.jpeg",
    photos: [
      { src: "img/Landmark-5.jpeg", alt: { en: "Inside the Gayer-Anderson Museum", ar: "من داخل متحف جايير أندرسون" } }
    ,
      { src: "img/photos/gayer-anderson-museum-2.jpg", alt: { en: "The facade of the Gayer-Anderson Museum", ar: "واجهة متحف جاير أندرسون" },
        credit: { author: "Richard Mortel", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Bayt_al-Kritiliyya_(Gayer-Anderson_Museum),_16th-17th_cents.,_Cairo_(1).jpg" } }
    ],
    location: { en: "Ahmed Ibn Tulun Street, Al-Sayeda Zeinab, Cairo", ar: "شارع أحمد بن طولون، السيدة زينب، القاهرة" },
    mapQuery: "Gayer-Anderson Museum Cairo",
    coords: { lat: 30.02838, lng: 31.250726 },
    hours: {
      checked: "2026-12-15",
      daily: true,
      source: "https://egymonuments.com/details/GayerAndersonMuseum",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "14:00" }
      ]
    },
    prices: {
      checked: "2026-12-15",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/GayerAndersonMuseum",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 100, student: 50 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 10, student: 5 }
      }
    }
  },
  {
    slug: "museum-of-islamic-art",
    governorate: "cairo",
    type: "museum",
    name: { en: "Museum of Islamic Art", ar: "متحف الفن الإسلامي" },
    summary: {
      en: "The largest museum of Islamic antiquities in the world, with collections from Egypt, India, China, Andalusia, the Levant and North Africa. The idea began in 1869.",
      ar: "أكبر متحف للآثار الإسلامية في العالم، ويعرض مجموعات من مصر والهند والصين والأندلس وبلاد الشام وشمال أفريقيا. بدأت فكرة إنشائه عام 1869."
    },
    history: {
      en: "The Museum of Islamic Art is the largest museum of Islamic antiquities in the world, displaying diverse collections of Islamic art from Egypt, India, China, Andalusia, the Levant, the Arabian Peninsula, North Africa, and other parts of the Islamic world. The idea of establishing it began during the reign of Khedive Ismail in 1869.",
      ar: "متحف الفن الإسلامي هو أكبر متحف للآثار الإسلامية في العالم، يعرض مجموعات متنوعة من الفن الإسلامي من مصر والهند والصين والأندلس وبلاد الشام وشبه الجزيرة العربية وشمال أفريقيا وأجزاء أخرى من العالم الإسلامي. بدأت فكرة إنشائه خلال عهد الخديوي إسماعيل في عام 1869."
    },
    image: "img/Landmark-6.jpeg",
    photos: [
      { src: "img/Landmark-6.jpeg", alt: { en: "The Museum of Islamic Art in Cairo", ar: "متحف الفن الإسلامي في القاهرة" } }
    ,
      { src: "img/photos/museum-of-islamic-art-2.jpg", alt: { en: "The facade of the Museum of Islamic Art in Cairo", ar: "واجهة متحف الفن الإسلامي في القاهرة" },
        credit: { author: "R Prazeres", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Museum_of_Islamic_Art_Cairo_DSCF7680.jpg" } }
    ],
    location: { en: "Port Said Street, Bab El-Khalq, Cairo", ar: "شارع بورسعيد، باب الخلق، القاهرة" },
    mapQuery: "Museum of Islamic Art Cairo",
    coords: { lat: 30.044789, lng: 31.252732 },
    hours: {
      checked: "2026-12-15",
      daily: true,
      source: "https://egymonuments.com/details/IslamicMuseum",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "14:30" }
      ]
    },
    prices: {
      checked: "2026-12-15",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/IslamicMuseum",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 340, student: 170 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 20, student: 10 }
      }
    }
  },
  {
    slug: "al-ghuri-agency",
    governorate: "cairo",
    type: "wikala",
    name: { en: "Sultan Al-Ghuri Agency", ar: "وكالة السلطان الغوري" },
    summary: {
      en: "A Mamluk caravanserai built by Sultan Qansuh al-Ghuri in 909 AH/1504-1505 AD, where merchants stayed with their goods. Five storeys around a courtyard.",
      ar: "وكالة مملوكية بناها السلطان قانصوه الغوري عام 909 هـ / 1504-1505 م، كان التجار يقيمون فيها مع بضائعهم. تتكون من خمسة طوابق حول فناء."
    },
    history: {
      en: "The Wikala of Sultan Qansuh al-Ghuri is a Mamluk caravanserai, a commercial agency where merchants stayed with their goods. Sultan al-Ashraf Qansuh al-Ghuri built it in 909 AH/1504-1505 AD as part of his complex in the Al-Ghuriya area of historic Cairo. Merchandise was stored and traded on the lower floors, while the upper floors held rented apartments. It has five storeys around a rectangular courtyard, is one of the best-preserved wikala buildings in Cairo, and now houses craft workshops.",
      ar: "وكالة السلطان قانصوه الغوري وكالة مملوكية، أي وكالة تجارية كان التجار يقيمون فيها مع بضائعهم. بناها السلطان الأشرف قانصوه الغوري عام 909 هـ / 1504-1505 م ضمن مجموعته المعمارية في منطقة الغورية بالقاهرة التاريخية. كانت البضائع تُخزّن وتُتداول في الطوابق السفلية، أما الطوابق العليا فكانت شققًا سكنية للإيجار. تتكون من خمسة طوابق حول فناء مستطيل، وتُعد من أفضل الوكالات المحفوظة في القاهرة، وتضم اليوم ورشًا للحرفيين."
    },
    image: "img/Landmark-7.jpeg",
    photos: [
      { src: "img/Landmark-7.jpeg", alt: { en: "The courtyard of the Wikala of Sultan Al-Ghuri", ar: "فناء وكالة السلطان الغوري" } }
    ,
      { src: "img/photos/al-ghuri-agency-2.jpg", alt: { en: "The courtyard of the Wikala of Sultan Al-Ghuri", ar: "فناء وكالة السلطان الغوري" },
        credit: { author: "Sailko", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Cairo,_wikala_di_al-ghouri_02.jpg" } }
    ],
    location: { en: "Al-Ghuriya, Al-Muizz li-Din Allah Street, Historic Cairo", ar: "الغورية، شارع المعز لدين الله، القاهرة التاريخية" },
    mapQuery: "Wikala of Al-Ghuri Cairo",
    coords: { lat: 30.045663, lng: 31.260868 },
  },
  {
    slug: "wasila-house",
    governorate: "cairo",
    type: "house",
    name: { en: "Mrs. Wasila's house", ar: "بيت السيدة وسيلة" },
    summary: {
      en: "An Ottoman house built by the brothers Abdul Haq and Lutfi Muhammad al-Kinani in 1074 AH/1664 AD. Lady Wasila Khatoun was its last resident.",
      ar: "منزل عثماني بناه الأخوان عبد الحق ولطفي محمد الكناني عام 1074 هـ / 1664 م، وكانت السيدة وسيلة خاتون آخر ساكنيه."
    },
    history: {
      en: "Its construction dates back to the Ottoman era, by the brothers Abdul Haq and Lutfi Muhammad al-Kinani in 1074 AH/1664 AD. Lady Wasila Khatoun was its last resident since the beginning of the 19th century AD. The entrance of the house overlooks Al-Sitt Wasila Alley.",
      ar: "يعود تاريخ بنائه إلى العصر العثماني، على يد الأخوين عبد الحق و لطفي محمد الكناني في عام 1074 هـ / 1664 م، وكانت السيدة وسيلة خاتون آخر ساكنيه منذ بداية القرن التاسع عشر الميلادي. يطل مدخل البيت على زقاق الست وسيلة."
    },
    image: "img/Landmark-8.jpg",
    photos: [
      { src: "img/Landmark-8.jpg", alt: { en: "Inside Mrs. Wasila's house", ar: "من داخل بيت السيدة وسيلة" } }
    ,
      { src: "img/photos/wasila-house-2.jpg", alt: { en: "The entrance of Wasila House", ar: "مدخل بيت السيدة وسيلة" },
        credit: { author: "Saraeltony", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%D8%A8%D9%8A%D8%AA_%D8%A7%D9%84%D8%B3%D8%AA_%D9%88%D8%B3%D9%8A%D9%84%D8%A9_%D8%8C%D8%A3%D8%AB%D8%A7%D8%B1_%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A%D8%A9%D8%8C%D9%8A%D8%B1%D8%AC%D8%B9_%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE_%D8%A5%D9%86%D8%B4%D8%A7%D8%A6%D9%87_%D9%84%D9%84%D8%B9%D8%B5%D8%B1_%D8%A7%D9%84%D8%B9%D8%AB%D9%85%D8%A7%D9%86%D9%8A_%D8%B9%D8%A7%D9%85_1664%D9%85_%D8%8C_%D9%88%D8%B3%D9%83%D9%86%D8%AA%D9%87_%D8%A7%D9%84%D8%B3%D8%AA_%D9%88%D8%B3%D9%8A%D9%84%D8%A9_%D8%AE%D8%A7%D8%AA%D9%88%D9%86%D8%8C%D8%A3%D8%AB%D8%B1_%D8%B1%D9%82%D9%85_445.jpg" } }
    ],
    location: { en: "Al-Sitt Wasila Alley, Al-Darb Al-Ahmar, Cairo", ar: "زقاق الست وسيلة، الدرب الأحمر، القاهرة" },
    mapQuery: "Beit Al-Sitt Wasila Cairo",
    coords: { lat: 30.044982, lng: 31.262645 },
    hours: {
      checked: "2026-12-15",
      daily: true,
      source: "https://egymonuments.com/details/Wasilahouse",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-15",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/Wasilahouse",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 100, student: 50 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 10, student: 5 }
      }
    }
  },
  {
    slug: "rawda-nilometer",
    governorate: "cairo",
    type: "nilometer",
    name: { en: "Rawda Island Nilometer", ar: "رَوْضة الجزيرة – النيلوميتر" },
    summary: {
      en: "Built in 247 AH/861 AD by order of the Abbasid Caliph Al-Mutawakkil, it measured the Nile flood level.",
      ar: "بُني عام 247 هـ / 861 م بأمر الخليفة العباسي المتوكل على الله، وكان يُستخدم لقياس مستوى فيضان النيل."
    },
    history: {
      en: "It was built in 247 AH/861 AD by order of the Abbasid Caliph Al-Mutawakkil on the island of Rawda. It was used to measure the flood level, allowing the determination of the amount of incoming water during the flood.",
      ar: "بُني في عام 247 هـ / 861 م بأمر من الخليفة العباسي المتوكل على الله على جزيرة الروضة، وكان يُستخدم لقياس مستوى الفيضان، مما يسمح بتحديد كمية المياه الواردة أثناء الفيضان."
    },
    image: "img/Landmark-9.jpeg",
    photos: [
      { src: "img/Landmark-9.jpeg", alt: { en: "The Nilometer on Rawda Island", ar: "النيلوميتر في جزيرة الروضة" } }
    ,
      { src: "img/photos/rawda-nilometer-2.jpg", alt: { en: "The measuring column inside the Nilometer", ar: "عمود القياس داخل النيلوميتر" },
        credit: { author: "Baldiri", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Cairo_Nilometer_2.jpg" } }
    ],
    location: { en: "Rawda Island, Cairo", ar: "جزيرة الروضة، القاهرة" },
    mapQuery: "Nilometer Rawda Island Cairo",
    coords: { lat: 30.006932, lng: 31.225 },
    hours: {
      checked: "2026-12-15",
      daily: false,
      source: "https://egymonuments.com/details/RawdaIslandNilometer",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-15",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/RawdaIslandNilometer",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 120, student: 60 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 20, student: 10 }
      }
    }
  },
  {
    slug: "al-jeddawi-agency",
    governorate: "luxor",
    type: "wikala",
    name: { en: "Al-Jeddawi Agency", ar: "وكالة الجدّاوي" },
    summary: {
      en: "Built by Hassan Bek Al-Jadawi in 1207 AH/1792 AD in Esna, evidence of the city's economic prosperity in the 12th AH/18th AD century.",
      ar: "بناها حسن بك الجدّاوي عام 1207 هـ / 1792 م في إسنا، وهي دليل على الازدهار الاقتصادي الذي شهدته المدينة في القرن 12 هـ / 18 م."
    },
    history: {
      en: "It was built by Hassan Bek Al-Jadawi in 1207 AH/1792 AD, who was named after him because he took over the Emirate of Jeddah in 1184 AH/1770 AD. The Jeddawi Agency is considered evidence of the economic prosperity that the city of Esna experienced during the 12th AH/18th AD century.",
      ar: "بُنيت على يد حسن بك الجدّاوي في عام 1207 هـ / 1792 م، الذي سُميت باسمه لأنه تولى إمارة جدة في عام 1184 هـ / 1770 م، وتُعتبر وكالة الجدّاوي دليلًا على الازدهار الاقتصادي الذي شهدته مدينة إسنا خلال القرن 12 هـ / 18 م."
    },
    image: "img/Landmark-10.jpeg",
    photos: [
      { src: "img/Landmark-10.jpeg", alt: { en: "The doorway of Al-Jeddawi Agency in Esna", ar: "مدخل وكالة الجدّاوي في إسنا" } }
    ,
      { src: "img/photos/al-jeddawi-agency-2.jpg", alt: { en: "Inside Al-Jeddawi Agency in Esna", ar: "من داخل وكالة الجدّاوي في إسنا" },
        credit: { author: "Roland Unger", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:EsnaWikalaGedawiInside.jpg" } }
    ],
    location: { en: "Esna, Luxor Governorate", ar: "إسنا، محافظة الأقصر" },
    mapQuery: "Al-Jeddawi Agency Esna Luxor",
    coords: { lat: 25.294024, lng: 32.556097 },
  },
  {
    slug: "qaitbay-citadel",
    governorate: "alexandria",
    type: "citadel",
    name: { en: "Qaitbay Citadel", ar: "قلعة قايتباي" },
    summary: {
      en: "Built by Sultan Al-Ashraf Qaitbay between 882 AH/1477 AD and 884 AH/1479 AD on the site of Pharos Island in Alexandria.",
      ar: "بُنيت على يد السلطان الأشرف قايتباي بين عامي 882 هـ / 1477 م و884 هـ / 1479 م في موقع جزيرة فاروس بالإسكندرية."
    },
    history: {
      en: "It was built by Sultan Al-Ashraf Abu Al-Nasr Qaitbay Al-Mahmudi between 882 AH/1477 AD and 884 AH/1479 AD. The citadel is located in the Anfoushi district, formerly Pharos Island, west of Alexandria, and consists of a rectangular area surrounded by the sea on three sides. The citadel has a main entrance on the southwest side in the form of two towers.",
      ar: "بُنيت على يد السلطان الأشرف أبو النصر قايتباي المحمودي بين عامي 882 هـ / 1477 م و 884 هـ / 1479 م. تقع القلعة في منطقة الأنفوشي - سابقًا جزيرة فاروس - غرب الإسكندرية، وتتكون من مساحة مستطيلة تحيط بها البحر من ثلاث جهات. للقلعة مدخل رئيسي على الجانب الجنوبي الغربي على شكل برجين."
    },
    image: "img/Landmark-11.jpeg",
    photos: [
      { src: "img/Landmark-11.jpeg", alt: { en: "Qaitbay Citadel in Alexandria", ar: "قلعة قايتباي في الإسكندرية" } }
    ,
      { src: "img/photos/qaitbay-citadel-2.jpg", alt: { en: "Qaitbay Citadel from the air", ar: "قلعة قايتباي من الجو" },
        credit: { author: "Hmkree", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%D9%82%D9%84%D8%B9%D8%A9_%D9%82%D8%A7%D9%8A%D8%AA%D8%A8%D8%A7%D9%8A_%D9%85%D9%86_%D8%A7%D9%84%D8%AC%D9%88.jpg" } }
    ],
    location: { en: "Anfoushi, Alexandria", ar: "الأنفوشي، الإسكندرية" },
    mapQuery: "Qaitbay Citadel Alexandria",
    coords: { lat: 31.213679, lng: 29.885413 },
    hours: {
      checked: "2026-12-15",
      daily: true,
      source: "https://www.egymonuments.com/locations/details/CitadelofQaitbay",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "19:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "09:00", lastEntry: "17:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-15",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://www.egymonuments.com/locations/details/CitadelofQaitbay",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 200, student: 100 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 60, student: 30 }
      }
    }
  },
  {
    slug: "jamal-al-din-house",
    governorate: "cairo",
    type: "house",
    name: { en: "Jamal al-Din house", ar: "بيت جمال الدين" },
    summary: {
      en: "The house of Jamal al-Din 'Shahbandar' in Khashqadam Alley, off Al-Muizz li-Din Allah Street, dated 1047 AH/1637 AD.",
      ar: "بيت جمال الدين «شاهبندر» في زقاق خشقدم المتفرع من شارع المعز لدين الله، ويعود إلى عام 1047 هـ / 1637 م."
    },
    history: {
      en: "The golden entity of Jamal al-Din \u201cShahbandar\u201d the Great in Egypt in the year 1047 AH/1637 AD, located in Khashqadam Alley (Hawsh Qadam) branching off from Al-Muizz li-Din Allah Street in the Al-Ghuriya area of Downtown Cairo. The house is considered one of Egypt's significant historical buildings.",
      ar: "الكيان الذهبي لجمال الدين \u201cشاهبندر\u201d الكبير في مصر في عام 1047 هـ / 1637 م، يقع في زقاق خشقدم (حوش قدم) المتفرع من شارع المعز لدين الله في منطقة الغورية بوسط القاهرة، ويُعتبر المنزل من المباني التاريخية الهامة في مصر."
    },
    image: "img/Landmark-12.jpeg",
    photos: [
      { src: "img/Landmark-12.jpeg", alt: { en: "The house of Jamal al-Din in Cairo", ar: "بيت جمال الدين في القاهرة" } }
    ],
    location: { en: "Khashqadam Alley, Al-Ghuriya, Cairo", ar: "زقاق خشقدم، الغورية، القاهرة" },
    mapQuery: "Beit Gamal al-Din Al-Ghuriya Cairo",
    coords: { lat: 30.043836, lng: 31.261181 },
    hours: {
      checked: "2026-12-15",
      daily: true,
      source: "https://egymonuments.com/details/Gamaleldin",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-15",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/Gamaleldin",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 30, student: 15 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 10, student: 5 }
      }
    }
  },
  {
    slug: "qalawun-complex",
    governorate: "cairo",
    type: "complex",
    name: { en: "Qalawun Complex", ar: "مجموعة السلطان قلاوون" },
    summary: {
      en: "Built by Sultan Al-Mansur Qalawun between 683 and 684 AH / 1284 and 1285 AD: a domed mausoleum, a madrasa and a hospital in the heart of Al-Muizz Street.",
      ar: "بناها السلطان المنصور قلاوون بين عامي 683 و684 هـ / 1284 و1285 م: قبة ضريحية ومدرسة وبيمارستان في قلب شارع المعز."
    },
    history: {
      en: "The complex was ordered by Sultan Al-Mansur Sayf al-Din Qalawun, known as al-Alfi, and built in 683-684 AH / 1284-1285 AD. A passage from the entrance leads to the domed mausoleum where Qalawun and his son Al-Nasir Muhammad are buried, one of the largest and finest domes in Cairo, and on the other side to the madrasa, built on a courtyard with two main iwans and smaller ones, with rooms for students. The passage ends at the bimaristan, the hospital where medicine and pharmacy were taught; a sabil was added beside the entrance under Al-Nasir Muhammad. The decoration in carved wood, marble and stone is among the best of the Mamluk period.",
      ar: "أمر ببناء المجموعة السلطان المنصور سيف الدين قلاوون، الملقب بالألفي، وشُيدت عام 683-684 هـ / 1284-1285 م. يبدأ البناء بمدخل يؤدي إلى ممر يوصل من جهة إلى القبة الضريحية التي دُفن فيها قلاوون وابنه الناصر محمد، وهي من أكبر وأجمل القباب القاهرية، ومن الجهة الأخرى إلى المدرسة ذات الصحن الأوسط والإيوانين الرئيسيين والإيوانات الصغيرة وحجرات الطلبة. وينتهي الممر بالبيمارستان الذي كان يُدرس فيه الطب والصيدلة، وأُضيف سبيل بجوار المدخل في عهد الناصر محمد. وتتميز المجموعة بزخارفها المنقوشة في الخشب والرخام والحجر."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Qalawun Complex", ar: "مجموعة السلطان قلاوون" } }
    ],
    location: { en: "Al-Muizz li-Din Allah Street, Al-Jamaliya, Historic Cairo", ar: "شارع المعز لدين الله، الجمالية، القاهرة التاريخية" },
    mapQuery: "Qalawun Complex Al Muizz Street Cairo",
    coords: { lat: 30.0494623, lng: 31.2607587 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://mota.gov.eg/ar/%D8%A7%D9%84%D8%A2%D8%AB%D8%A7%D8%B1-%D9%88%D8%A7%D9%84%D9%85%D8%AA%D8%A7%D8%AD%D9%81/%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3-%D8%A7%D9%84%D8%A3%D8%B9%D9%84%D9%89-%D9%84%D9%84%D8%A2%D8%AB%D8%A7%D8%B1/%D8%AF%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D9%85%D9%88%D8%A7%D9%82%D8%B9-%D8%A7%D9%84%D8%A3%D8%AB%D8%B1%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D9%81%D8%AA%D9%88%D8%AD%D8%A9-%D9%84%D9%84%D8%B2%D9%8A%D8%A7%D8%B1%D8%A9-%D8%AC%D8%AF%D9%8A%D8%AF/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%A7%D9%84%D8%B3%D9%84%D8%B7%D8%A7%D9%86-%D9%82%D9%84%D8%A7%D9%88%D9%88%D9%86/",
      sourceName: { en: "Ministry of Tourism and Antiquities site guide", ar: "دليل المواقع الأثرية بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Every day", ar: "كل يوم" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://mota.gov.eg/media/3ptichok/ticket-english-1.pdf",
      sourceName: { en: "Ministry of Tourism and Antiquities price list", ar: "قائمة أسعار التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 220, student: 110 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 20, student: 10 }
      },
      note: { en: "The Ministry sells one ticket for Al-Muizz Street that covers the complex; there is no separate ticket.", ar: "الوزارة تبيع تذكرة واحدة لشارع المعز تشمل المجموعة، ومفيش تذكرة منفصلة." }
    }
  },
  {
    slug: "barquq-mosque",
    governorate: "cairo",
    type: "madrasa",
    name: { en: "Mosque and Madrasa of Sultan Barquq", ar: "مسجد ومدرسة السلطان برقوق" },
    summary: {
      en: "Built by Sultan Al-Zahir Barquq between 786 and 788 AH / 1384 and 1386 AD as a madrasa and a khanqah, where students and Sufis lived and studied together.",
      ar: "بناها السلطان الظاهر برقوق بين عامي 786 و788 هـ / 1384 و1386 م مدرسةً وخانقاة، كان يجتمع فيها طلبة العلم والصوفية."
    },
    history: {
      en: "Sultan Al-Zahir Barquq built it in 786-788 AH / 1384-1386 AD. The four schools of law were taught there, with tafsir, hadith, the readings of the Quran and Sufism, and it kept a staff for the building itself: a librarian, a cook, a water-wheel operator, sweepers and lamp-lighters. Sultan Abu Sa'id Jaqmaq added a minbar, so the madrasa also served as a congregational mosque. The plan is the classic Mamluk one: an open courtyard with four iwans, the deepest of them the qibla iwan, and doors opening onto the tomb dome, the students' rooms and the Sufis' cells.",
      ar: "شيدها السلطان الملك الظاهر برقوق بين عامي 786 و788 هـ / 1384 و1386 م. كانت تُدرس فيها المذاهب الفقهية الأربعة وعلوم التفسير والحديث والقراءات والتصوف، وكانت تضم وظائف لخدمة المنشأة مثل خازن المكتبة والطباخ وسائق الساقية والفراشين والقائمين على الإنارة. وأضاف لها السلطان أبو سعيد جقمق منبراً فصارت تؤدي دور الجامع. وتخطيطها تقليدي للمدارس المملوكية: صحن مكشوف تتعامد عليه أربعة إيوانات أكبرها إيوان القبلة، وتفتح الأبواب على القبة الضريحية وحجرات الطلبة وخلاوي الصوفية."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Mosque and Madrasa of Sultan Barquq", ar: "مسجد ومدرسة السلطان برقوق" } }
    ],
    location: { en: "Al-Muizz li-Din Allah Street, Al-Ghuriya, Historic Cairo", ar: "شارع المعز لدين الله، الغورية، القاهرة التاريخية" },
    mapQuery: "Mosque of Barquq Al Muizz Street Cairo",
    coords: { lat: 30.0500819, lng: 31.2608413 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://mota.gov.eg/ar/%D8%A7%D9%84%D8%A2%D8%AB%D8%A7%D8%B1-%D9%88%D8%A7%D9%84%D9%85%D8%AA%D8%A7%D8%AD%D9%81/%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3-%D8%A7%D9%84%D8%A3%D8%B9%D9%84%D9%89-%D9%84%D9%84%D8%A2%D8%AB%D8%A7%D8%B1/%D8%AF%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D9%85%D9%88%D8%A7%D9%82%D8%B9-%D8%A7%D9%84%D8%A3%D8%AB%D8%B1%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D9%81%D8%AA%D9%88%D8%AD%D8%A9-%D9%84%D9%84%D8%B2%D9%8A%D8%A7%D8%B1%D8%A9-%D8%AC%D8%AF%D9%8A%D8%AF/%D9%85%D8%AF%D8%B1%D8%B3%D8%A9-%D9%88%D8%AE%D8%A7%D9%86%D9%82%D8%A7%D8%A9-%D8%A7%D9%84%D8%B3%D9%84%D8%B7%D8%A7%D9%86-%D8%A7%D9%84%D8%B8%D8%A7%D9%87%D8%B1-%D8%A8%D8%B1%D9%82%D9%88%D9%82/",
      sourceName: { en: "Ministry of Tourism and Antiquities site guide", ar: "دليل المواقع الأثرية بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Every day", ar: "كل يوم" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://mota.gov.eg/media/3ptichok/ticket-english-1.pdf",
      sourceName: { en: "Ministry of Tourism and Antiquities price list", ar: "قائمة أسعار التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 220, student: 110 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 20, student: 10 }
      },
      note: { en: "The Ministry sells one ticket for Al-Muizz Street that covers the mosque; there is no separate ticket.", ar: "الوزارة تبيع تذكرة واحدة لشارع المعز تشمل المسجد، ومفيش تذكرة منفصلة." }
    }
  },
  {
    slug: "ibn-tulun-mosque",
    governorate: "cairo",
    type: "mosque",
    name: { en: "Mosque of Ibn Tulun", ar: "مسجد أحمد بن طولون" },
    summary: {
      en: "Finished by Ahmad ibn Tulun in 265 AH / 879 AD in red brick, the oldest mosque in Egypt that keeps most of its original shape.",
      ar: "انتهى أحمد بن طولون من بنائه عام 265 هـ / 879 م من الطوب الأحمر، وهو أقدم مساجد مصر التي احتفظت بمعظم شكلها الأصلي."
    },
    history: {
      en: "Ahmad ibn Tulun finished the mosque in 265 AH / 879 AD, building it in red brick. It is a square open courtyard with a dome of light in the middle, surrounded by four porticoes; the qibla portico has five arcades and the other three have two each. The outer walls are crowned with crenellations cut into openwork shapes known as the brides. Its most famous feature is the minaret, whose staircase winds up the outside of the shaft, so it is called the spiral minaret, after the one at Samarra in Iraq.",
      ar: "انتهى أحمد بن طولون من تشييد مسجده عام 265 هـ / 879 م، وبناه من الطوب الأحمر. وهو صحن أوسط مربع مكشوف تتوسطه قبة وضوء، ويحيط به أربع ظلات، أكبرهما ظلة القبلة بخمسة أروقة، أما الظلات الثلاث الأخرى فبكل منها رواقان. وتُتوّج واجهاته الخارجية شرافات ذات أشكال مفرغة عُرفت بالعرائس. وأهم ما يميزه مئذنته التي يلتف سلمها حول بدنها من الخارج، فعُرفت بالمئذنة الملوية، تشبيهاً بمئذنة جامع سامراء بالعراق."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Mosque of Ibn Tulun", ar: "مسجد أحمد بن طولون" } }
    ],
    location: { en: "Al-Khudayri Street, Al-Sayeda Zeinab, Cairo", ar: "شارع الخضيري، السيدة زينب، القاهرة" },
    mapQuery: "Mosque of Ibn Tulun Cairo",
    coords: { lat: 30.0287138, lng: 31.2502469 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://mota.gov.eg/ar/%D8%A7%D9%84%D8%A2%D8%AB%D8%A7%D8%B1-%D9%88%D8%A7%D9%84%D9%85%D8%AA%D8%A7%D8%AD%D9%81/%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3-%D8%A7%D9%84%D8%A3%D8%B9%D9%84%D9%89-%D9%84%D9%84%D8%A2%D8%AB%D8%A7%D8%B1/%D8%AF%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D9%85%D9%88%D8%A7%D9%82%D8%B9-%D8%A7%D9%84%D8%A3%D8%AB%D8%B1%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D9%81%D8%AA%D9%88%D8%AD%D8%A9-%D9%84%D9%84%D8%B2%D9%8A%D8%A7%D8%B1%D8%A9-%D8%AC%D8%AF%D9%8A%D8%AF/%D9%85%D8%B3%D8%AC%D8%AF-%D8%A3%D8%AD%D9%85%D8%AF-%D8%A8%D9%86-%D8%B7%D9%88%D9%84%D9%88%D9%86/",
      sourceName: { en: "Ministry of Tourism and Antiquities site guide", ar: "دليل المواقع الأثرية بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Every day", ar: "كل يوم" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
  },
  {
    slug: "sultan-hassan-mosque",
    governorate: "cairo",
    type: "madrasa",
    name: { en: "Mosque and Madrasa of Sultan Hassan", ar: "مسجد ومدرسة السلطان حسن" },
    summary: {
      en: "Built by Sultan Al-Nasir Hasan between 757 and 764 AH / 1356 and 1363 AD, with a minaret about 68 metres high, the tallest in Cairo.",
      ar: "بناها السلطان الناصر حسن بين عامي 757 و764 هـ / 1356 و1363 م، ومئذنتها نحو 68 متراً، وهي الأطول في القاهرة."
    },
    history: {
      en: "Sultan Al-Nasir Hasan built the mosque and madrasa between 757 and 764 AH / 1356 and 1363 AD. Four iwans open onto the courtyard, one for each school of law, and behind them stand the students' rooms. The portal is one of the finest doorways of the Mamluk period, and the minaret, at about 68 metres, is the tallest in Cairo. One of its minarets collapsed during construction and killed a number of people. The building faces the Al-Rifa'i Mosque across the square, raised between 1869 and 1911.",
      ar: "بُني المسجد والمدرسة في عهد السلطان الناصر حسن بين عامي 757 و764 هـ / 1356 و1363 م. تفتح أربعة إيوانات على الصحن، كل منها لمذهب من المذاهب الفقهية الأربعة، وخلفها حجرات الطلبة. ويُعد مدخلها من أجمل مداخل العصر المملوكي، ومئذنتها بنحو 68 متراً هي الأطول في القاهرة. وقد سقطت إحدى مآذنها أثناء البناء فقتلت عدداً من الناس. ويقابلها في الميدان جامع الرفاعي الذي بُني بين عامي 1869 و1911."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Mosque and Madrasa of Sultan Hassan", ar: "مسجد ومدرسة السلطان حسن" } }
    ],
    location: { en: "Salah El-Din Square, Al-Khalifa, Historic Cairo", ar: "ميدان صلاح الدين، الخليفة، القاهرة التاريخية" },
    mapQuery: "Mosque of Sultan Hassan Cairo",
    coords: { lat: 30.0324087, lng: 31.2562365 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/Mosque-MadrassaSultanHassan",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://mota.gov.eg/media/3ptichok/ticket-english-1.pdf",
      sourceName: { en: "Ministry of Tourism and Antiquities price list", ar: "قائمة أسعار التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 220, student: 110 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 0, student: 0, free: true }
      },
      note: { en: "The Ministry's price list prints no Egyptian ticket for this mosque, so entry for Egyptians is free.", ar: "قائمة أسعار الوزارة مفيش فيها تذكرة مصري للمسجد ده، فالدخول للمصريين مجاني." }
    }
  },
  {
    slug: "giza-pyramids",
    governorate: "giza",
    type: "pyramid",
    name: { en: "Pyramids of Giza", ar: "أهرامات الجيزة" },
    summary: {
      en: "The tombs of three Fourth Dynasty kings, Khufu, Khafre and Menkaure, built about 2560 BC on the plateau west of Cairo, with the Great Sphinx beside them.",
      ar: "مقابر ثلاثة من ملوك الأسرة الرابعة: خوفو وخفرع ومنقرع، بُنيت نحو 2560 ق.م على الهضبة غرب القاهرة، ويقف بجوارها أبو الهول."
    },
    history: {
      en: "The Great Pyramid of Khufu is the largest, built about 2560 BC from some 2.3 million blocks and about 146 metres high before its casing was stripped. Khafre's pyramid is slightly smaller but stands higher on the plateau, and it keeps part of its limestone casing at the top. Menkaure's is the smallest of the three. The Great Sphinx, about 73 metres long, was carved from a limestone outcrop left in the quarry. Around the three kings lie the smaller pyramids of their queens and rows of mastabas for officials and family.",
      ar: "الهرم الأكبر لخوفو هو الأكبر، بُني نحو 2560 ق.م من نحو 2.3 مليون كتلة حجرية، وكان ارتفاعه نحو 146 متراً قبل أن تُنزع كسوته. وهرم خفرع أصغر قليلاً لكنه أعلى موقعاً على الهضبة، وقد بقي جزء من كسوته الجيرية عند قمته. أما هرم منقرع فهو الأصغر. وأبو الهول، بطول نحو 73 متراً، نُحت من كتلة صخرية جيرية تُركت في المحجر. وحول الأهرامات الثلاثة أهرامات صغيرة لملكاتهم ومصاطب لكبار الموظفين وأفراد الأسرة."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Pyramids of Giza", ar: "أهرامات الجيزة" } }
    ],
    location: { en: "Al-Haram, Giza", ar: "الهرم، الجيزة" },
    mapQuery: "Pyramids of Giza",
    coords: { lat: 29.9791647, lng: 31.1342133 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/Pyramids",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "07:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "07:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "08:00", lastEntry: "15:30" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/Pyramids",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 700, student: 350 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 60, student: 30 }
      },
      note: { en: "Going inside a pyramid is a separate ticket, sold at the gate.", ar: "الدخول جوه الهرم بتذكرة منفصلة من شباك التذاكر." }
    }
  },
  {
    slug: "saqqara",
    governorate: "giza",
    type: "necropolis",
    name: { en: "Saqqara", ar: "سقارة" },
    summary: {
      en: "Egypt's first pyramid, the Step Pyramid of Djoser, built about 2650 BC by the architect Imhotep, in a necropolis in use for more than 3,000 years.",
      ar: "أول هرم في مصر، هرم زوسر المدرج، بناه المهندس إمحوتب نحو 2650 ق.م، في جبانة استُخدمت أكثر من 3000 سنة."
    },
    history: {
      en: "Djoser's Step Pyramid is the oldest stone building on this scale in the world: six mastabas stacked one above the other, inside a walled complex about 1,600 metres around. Unas, the last king of the Fifth Dynasty, covered the walls of his burial chamber with the Pyramid Texts, the oldest religious writings that have come down to us, and Teti built nearby. The Serapeum holds the sarcophagi of the Apis bulls. The Imhotep Museum at the entrance keeps finds from the site.",
      ar: "هرم زوسر المدرج أقدم بناء حجري بهذا الحجم في العالم: ست مصاطب فوق بعضها داخل مجموعة محاطة بسور طوله نحو 1600 متر. وكسا أوناس، آخر ملوك الأسرة الخامسة، جدران حجرة دفنه بنصوص الأهرام، أقدم ما وصلنا من الكتابات الدينية، وبنى تتي هرمه قريباً منه. ويضم السرابيوم توابيت عجول أبيس المقدسة. وفي متحف إمحوتب عند المدخل قطع أثرية اكتُشفت في الموقع."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Saqqara", ar: "سقارة" } }
    ],
    location: { en: "Saqqara, Giza", ar: "سقارة، الجيزة" },
    mapQuery: "Saqqara Necropolis Giza",
    coords: { lat: 29.8712012, lng: 31.2165659 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/SaqqaraMonuments",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "08:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "08:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "08:00", lastEntry: "15:30" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/SaqqaraMonuments",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 600, student: 300 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 30, student: 10 }
      },
      note: { en: "The Ministry also sells an all-inclusive Saqqara ticket at 1,400 EGP for a non-Egyptian adult and 120 EGP for an Egyptian adult, covering the tombs and the Imhotep Museum.", ar: "الوزارة بتبيع كمان تذكرة سقارة الشاملة بـ1400 جنيه للأجنبي البالغ و120 جنيه للمصري البالغ، وتشمل المقابر ومتحف إمحوتب." }
    }
  },
  {
    slug: "bibliotheca-alexandrina",
    governorate: "alexandria",
    type: "library",
    name: { en: "Bibliotheca Alexandrina", ar: "مكتبة الإسكندرية" },
    summary: {
      en: "Opened in 2002 near the site of the ancient library: a granite wall carved with letters from more than a hundred scripts, and one of the largest reading rooms in the world.",
      ar: "افتُتحت عام 2002 قرب موقع المكتبة القديمة: سور من الجرانيت محفور عليه حروف من أكثر من مئة خط، وقاعة قراءة من أكبر قاعات القراءة في العالم."
    },
    history: {
      en: "The library opened in 2002, designed by the Norwegian firm Snohetta. The main reading room covers about 20,000 square metres over eleven levels that step down towards the sea under a glass roof tilted like a sundial, and daylight reaches every level. The outer wall is Aswan granite carved with characters from more than a hundred scripts, a nod to the ancient library. Inside are the Antiquities Museum, the Manuscripts Museum, the Sadat Museum, a planetarium and a science centre.",
      ar: "افتُتحت المكتبة عام 2002، وصممها مكتب سنوهيتا النرويجي. قاعة القراءة الرئيسية مساحتها نحو 20 ألف متر مربع على أحد عشر مستوى تنحدر ناحية البحر تحت سقف زجاجي مائل كالمزولة، ويصل ضوء النهار إلى كل المستويات. وسورها الخارجي من جرانيت أسوان محفور عليه حروف من أكثر من مئة خط، في إشارة إلى المكتبة القديمة. وتضم بداخلها متحف الآثار ومتحف المخطوطات ومتحف السادات وقبة سماوية ومركز علوم."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Bibliotheca Alexandrina", ar: "مكتبة الإسكندرية" } }
    ],
    location: { en: "El Shatby, Alexandria", ar: "الشاطبي، الإسكندرية" },
    mapQuery: "Bibliotheca Alexandrina",
    coords: { lat: 31.2086605, lng: 29.9089329 },
    hours: {
      checked: "2026-12-19",
      daily: false,
      source: "https://www.bibalex.org/en/page/ba_visiting",
      sourceName: { en: "Bibliotheca Alexandrina admission page", ar: "صفحة التذاكر بمكتبة الإسكندرية" },
      seasons: [
        { label: { en: "Sunday to Thursday", ar: "الأحد إلى الخميس" }, opens: "10:00", lastEntry: "19:00" },
        { label: { en: "Saturday", ar: "السبت" }, opens: "10:00", lastEntry: "14:00" },
        { label: { en: "Friday", ar: "الجمعة" }, closed: true }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://www.bibalex.org/en/page/ba_visiting",
      sourceName: { en: "Bibliotheca Alexandrina admission page", ar: "صفحة التذاكر بمكتبة الإسكندرية" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 150, student: 20 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 10, student: 5 }
      },
      note: { en: "The inclusive ticket, which adds the Antiquities Museum, the Manuscripts Museum and the free museums, is 300 EGP for a non-Egyptian adult and 50 EGP for an Egyptian adult.", ar: "التذكرة الشاملة، اللي بتضيف متحف الآثار ومتحف المخطوطات والمتاحف المجانية، بـ300 جنيه للأجنبي البالغ و50 جنيه للمصري البالغ." }
    }
  },
  {
    slug: "catacombs-kom-el-shoqafa",
    governorate: "alexandria",
    type: "catacomb",
    name: { en: "Catacombs of Kom El Shoqafa", ar: "مقابر كوم الشقافة" },
    summary: {
      en: "A Roman-era burial ground cut three levels into the rock, found in 1900 when a donkey fell through its roof, with carvings that mix Egyptian, Greek and Roman art.",
      ar: "جبانة من العصر الروماني محفورة في الصخر على ثلاثة مستويات، اكتُشفت عام 1900 لما سقط حمار من فتحة في سقفها، ونقوشها تخلط الفن المصري واليوناني والروماني."
    },
    history: {
      en: "The catacombs were cut in the second century AD, in three levels below ground, around a shaft with a spiral staircase that was used to lower the bodies. A triclinium near the entrance was for funeral meals. The main tomb mixes Egyptian funerary scenes with figures dressed in Greek and Roman style, and a hall added in the reign of Caracalla holds more burials. Groundwater has flooded the lowest level, and the site takes its name from the heaps of pottery shards found above it.",
      ar: "حُفرت المقابر في القرن الثاني الميلادي على ثلاثة مستويات تحت الأرض، حول بئر بسلم حلزوني كان يُستخدم لإنزال الجثامين. وفي المدخل تريكلينيوم لإقامة ولائم الجنازة. ويخلط المقبر الرئيسي مشاهد جنائزية مصرية بأشكال بملابس يونانية ورومانية، وفيها قاعة أُضيفت في عهد كاراكلا. وقد غمرت المياه الجوفية المستوى السفلي، والموقع أخذ اسمه من أكوام الشقف الفخارية التي وُجدت فوقه."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Catacombs of Kom El Shoqafa", ar: "مقابر كوم الشقافة" } }
    ],
    location: { en: "Kom El Shoqafa, Karmouz, Alexandria", ar: "كوم الشقافة، كرموز، الإسكندرية" },
    mapQuery: "Catacombs of Kom El Shoqafa Alexandria",
    coords: { lat: 31.1783926, lng: 29.8930478 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/KomelShoqafaCatacombs",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "09:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "09:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/KomelShoqafaCatacombs",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 200, student: 100 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 30, student: 10 }
      }
    }
  },
  {
    slug: "karnak-temple",
    governorate: "luxor",
    type: "temple",
    name: { en: "Karnak Temple", ar: "معبد الكرنك" },
    summary: {
      en: "The precinct of Amun-Ra at Karnak, built and enlarged over about 2,000 years, from the Middle Kingdom to the Ptolemaic period.",
      ar: "معبد آمون رع في الكرنك، بُني ووُسّع على مدى نحو 2000 سنة، من الدولة الوسطى حتى العصر البطلمي."
    },
    history: {
      en: "Kings built at Karnak for about two thousand years, each adding to what came before, so the site is a record of Egyptian architecture rather than one building. The Great Hypostyle Hall holds 134 columns over about 5,000 square metres, raised by Seti I and finished by Ramesses II. Around it stand the obelisks of Hatshepsut, the sacred lake, the temple of Khonsu and the avenue of sphinxes that ran to Luxor Temple. The Open Air Museum keeps the White Chapel of Senusret I and other buildings taken down and rebuilt.",
      ar: "بنى الملوك في الكرنك نحو ألفي سنة، كل منهم يضيف إلى ما قبله، فأصبح الموقع سجلاً للعمارة المصرية لا بناءً واحداً. وتضم قاعة الأعمدة الكبرى 134 عموداً على مساحة نحو 5000 متر مربع، بدأها سيتي الأول وأكملها رمسيس الثاني. وحولها مسلتا حتشبسوت والبحيرة المقدسة ومعبد خونسو وطريق الكباش الذي كان يصل إلى معبد الأقصر. ويحفظ المتحف المفتوح المقصورة البيضاء لسنوسرت الأول ومباني أخرى فُككت وأُعيد بناؤها."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Karnak Temple", ar: "معبد الكرنك" } }
    ],
    location: { en: "Karnak, Luxor", ar: "الكرنك، الأقصر" },
    mapQuery: "Karnak Temple Luxor",
    coords: { lat: 25.7159179, lng: 32.6578415 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/KarnakTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "06:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "06:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "06:00", lastEntry: "16:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/KarnakTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 600, student: 300 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 40, student: 20 }
      }
    }
  },
  {
    slug: "luxor-temple",
    governorate: "luxor",
    type: "temple",
    name: { en: "Luxor Temple", ar: "معبد الأقصر" },
    summary: {
      en: "Built about 1400 BC under Amenhotep III and finished by Tutankhamun and Horemheb, and joined to Karnak by an avenue of sphinxes about 2.7 kilometres long.",
      ar: "بُني نحو 1400 ق.م في عهد أمنحتب الثالث وأكمله توت عنخ آمون وحورمحب، ويربطه بالكرنك طريق كباش بطول نحو 2.7 كيلومتر."
    },
    history: {
      en: "Amenhotep III began the temple about 1400 BC, and Tutankhamun and Horemheb finished the colonnade and the reliefs. It was dedicated to Amun, Mut and Khonsu, and the god's boat came here from Karnak once a year for the Opet festival. Ramesses II added the court, the pylon and two obelisks; one of the pair has stood in Paris since 1836. The avenue of sphinxes that links the temple to Karnak was reopened in 2021. Inside the walls are a Roman-era chapel and a mosque built into the temple.",
      ar: "بدأ أمنحتب الثالث بناء المعبد نحو 1400 ق.م، وأكمل توت عنخ آمون وحورمحب الصالة المستعرضة والنقوش. وكان مكرساً لآمون وموت وخونسو، وكان مركب الإله يأتي إليه من الكرنك مرة كل سنة في عيد الأوبت. وأضاف رمسيس الثاني الفناء والصرح ومسلتين، إحداهما قائمة في باريس منذ 1836. وأُعيد افتتاح طريق الكباش الذي يربط المعبد بالكرنك عام 2021. وداخل الأسوار مقصورة من العصر الروماني ومسجد بُني داخل المعبد."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Luxor Temple", ar: "معبد الأقصر" } }
    ],
    location: { en: "Luxor city centre, Luxor", ar: "وسط مدينة الأقصر، الأقصر" },
    mapQuery: "Luxor Temple",
    coords: { lat: 25.699525, lng: 32.6390695 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/LuxorTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "06:00", lastEntry: "19:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "06:00", lastEntry: "19:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "06:00", lastEntry: "19:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/LuxorTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 500, student: 250 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 40, student: 20 }
      }
    }
  },
  {
    slug: "hatshepsut-temple",
    governorate: "luxor",
    type: "temple",
    name: { en: "Temple of Hatshepsut at Deir el-Bahari", ar: "معبد حتشبسوت في الدير البحري" },
    summary: {
      en: "The mortuary temple of Queen Hatshepsut, built about 1470 BC at Deir el-Bahari by her architect Senenmut, in three terraces set against the cliff.",
      ar: "معبد حتشبسوت الجنائزي، بناه مهندسها سننموت نحو 1470 ق.م في الدير البحري، على ثلاث شرفات ملاصقة للجبل."
    },
    history: {
      en: "Hatshepsut built her mortuary temple at Deir el-Bahari about 1470 BC, and its three colonnaded terraces climb the cliff face, joined by ramps. The reliefs record the expedition she sent to the land of Punt and her divine birth, and the sanctuary of Amun is cut into the rock behind the upper terrace. After her death her name and image were chiselled away in places. In the Coptic period the temple was used as a monastery, which is where the Arabic name Deir el-Bahari comes from.",
      ar: "بنَت حتشبسوت معبدها الجنائزي في الدير البحري نحو 1470 ق.م، وتصعد شرفاته الثلاث ذات الأعمدة في سفح الجبل ويربط بينها منحدرات. وتسجل نقوشه رحلة بعثتها إلى بلاد بونت وميلادها الإلهي، وقداسة آمون محفورة في الصخر خلف الشرفة العليا. وبعد وفاتها مُحي اسمها وصورتها في بعض المواضع. وفي العصر القبطي استُخدم المعبد ديراً، ومن هنا جاء الاسم العربي الدير البحري."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Temple of Hatshepsut at Deir el-Bahari", ar: "معبد حتشبسوت في الدير البحري" } }
    ],
    location: { en: "Deir el-Bahari, West Bank, Luxor", ar: "الدير البحري، البر الغربي، الأقصر" },
    mapQuery: "Temple of Hatshepsut Deir el-Bahari Luxor",
    coords: { lat: 25.7372398, lng: 32.6086902 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/HatshepsutTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "06:00", lastEntry: "17:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "06:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "06:00", lastEntry: "16:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/HatshepsutTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 440, student: 220 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 40, student: 20 }
      }
    }
  },
  {
    slug: "valley-of-the-kings",
    governorate: "luxor",
    type: "necropolis",
    name: { en: "Valley of the Kings", ar: "وادي الملوك" },
    summary: {
      en: "The burial place of the New Kingdom pharaohs, with more than sixty tombs cut into the rock, from Thutmose I to Ramesses XI.",
      ar: "مقابر ملوك الدولة الحديثة، أكثر من ستين مقبرة محفورة في الصخر، من تحتمس الأول إلى رمسيس الحادي عشر."
    },
    history: {
      en: "From the Eighteenth Dynasty on, the kings of the New Kingdom were buried in this valley on the west bank, in tombs cut deep into the rock and painted with scenes from the books of the afterlife. More than sixty are known. Howard Carter found the tomb of Tutankhamun here in 1922, almost untouched, and the tomb of Seti I is the longest and deepest in the valley. The workmen who cut the tombs lived at Deir el-Medina nearby, and their own village and tombs have been excavated.",
      ar: "من عهد الأسرة الثامنة عشرة دُفن ملوك الدولة الحديثة في هذا الوادي في البر الغربي، في مقابر محفورة بعمق في الصخر ومزينة بمناظر من كتب العالم الآخر. والمعروف منها أكثر من ستين مقبرة. وفيها اكتشف هوارد كارتر مقبرة توت عنخ آمون عام 1922 شبه سليمة، ومقبرة سيتي الأول هي الأطول والأعمق في الوادي. وكان العمال الذين حفروا المقابر يعيشون في دير المدينة القريب، وقد نُقّبت قريتهم ومقابرهم."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Valley of the Kings", ar: "وادي الملوك" } }
    ],
    location: { en: "Valley of the Kings, West Bank, Luxor", ar: "وادي الملوك، البر الغربي، الأقصر" },
    mapQuery: "Valley of the Kings Luxor",
    coords: { lat: 25.7404899, lng: 32.6017581 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/ValleyOfKings",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "06:00", lastEntry: "17:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "06:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "06:00", lastEntry: "16:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/ValleyOfKings",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 750, student: 375 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 60, student: 30 }
      },
      note: { en: "Tutankhamun's tomb and the tomb of Seti I are separate tickets.", ar: "مقبرة توت عنخ آمون ومقبرة سيتي الأول بتذكرتين منفصلتين." }
    }
  },
  {
    slug: "philae-temple",
    governorate: "aswan",
    type: "temple",
    name: { en: "Philae Temple", ar: "معبد فيلة" },
    summary: {
      en: "The temple of Isis on the island of Agilkia, moved stone by stone in the 1970s when the water behind the High Dam was about to cover its old island.",
      ar: "معبد إيزيس على جزيرة أجيليكا، نُقل حجراً حجراً في السبعينيات لما كادت مياه السد العالي تغمر جزيرته القديمة."
    },
    history: {
      en: "Most of what stands on Agilkia was built in the Ptolemaic and Roman periods, with the kiosk of Trajan, the mammisi and the temple of Isis at its centre. The last inscription in hieroglyphs, dated 394 AD, was written here. When Lake Nasser rose behind the High Dam, UNESCO took the temple down and rebuilt it on Agilkia between 1972 and 1980, and the island is reached by boat from the landing on the old island.",
      ar: "معظم ما يقوم على أجيليكا بُني في العصرين البطلمي والروماني، وفيها كشك تراجان والماميزي ومعبد إيزيس في وسطها. وفيها كُتب آخر نقش بالهيروغليفية، مؤرخ بعام 394 م. ولما ارتفعت مياه بحيرة ناصر خلف السد العالي، فككت اليونسكو المعبد وأعادت بناءه على أجيليكا بين عامي 1972 و1980، ويُوصل إليها بالقارب من مرسى الجزيرة القديمة."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Philae Temple", ar: "معبد فيلة" } }
    ],
    location: { en: "Agilkia Island, Aswan", ar: "جزيرة أجيليكا، أسوان" },
    mapQuery: "Philae Temple Aswan",
    coords: { lat: 24.0252548, lng: 32.8841893 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/PhilaeTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "07:00", lastEntry: "15:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "07:00", lastEntry: "15:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "07:00", lastEntry: "15:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/PhilaeTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 550, student: 275 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 40, student: 20 }
      },
      note: { en: "The boat to the island is paid separately at the landing.", ar: "القارب للجزيرة بيتدفع لوحده عند المرسى." }
    }
  },
  {
    slug: "abu-simbel",
    governorate: "aswan",
    type: "temple",
    name: { en: "Abu Simbel Temples", ar: "معبدا أبو سمبل" },
    summary: {
      en: "Two temples cut into the rock by Ramesses II about 1264 BC, with four seated colossi of the king, twenty metres high, at the door of the Great Temple.",
      ar: "معبدان محفوران في الصخر أمر بهما رمسيس الثاني نحو 1264 ق.م، وأمام مدخل المعبد الكبير أربعة تماثيل جالسة للملك بارتفاع عشرين متراً."
    },
    history: {
      en: "Ramesses II cut the two temples into the sandstone about 1264 BC. The Great Temple is for Ra-Horakhty, with four seated colossi of the king at its door and a row of baboons above the cornice, and the Small Temple is for Hathor and Queen Nefertari. Twice a year, on 22 February and 22 October, the rising sun reaches the sanctuary and lights three of the four statues there, leaving the fourth in the dark. UNESCO moved both temples to higher ground between 1964 and 1968 before the lake covered the original site.",
      ar: "حفر رمسيس الثاني المعبدين في الحجر الرملي نحو 1264 ق.م. المعبد الكبير مكرس لرع حوراختي، وأمام مدخله أربعة تماثيل جالسة للملك، وفوق الكورنيش صف من القرود، والمعبد الصغير مكرس لحتحور والملكة نفرتاري. ومرتين كل سنة، في 22 فبراير و22 أكتوبر، تصل شمس الصباح إلى قدس الأقداس فتضيء ثلاثة من التماثيل الأربعة وتترك الرابع في الظلام. ونقلت اليونسكو المعبدين إلى أرض أعلى بين عامي 1964 و1968 قبل أن تغمر البحيرة الموقع الأصلي."
    },
    image: "img/photos/site-photo-coming-soon.jpg",
    photos: [
      { src: "img/photos/site-photo-coming-soon.jpg", alt: { en: "Abu Simbel Temples", ar: "معبدا أبو سمبل" } }
    ],
    location: { en: "Abu Simbel, Aswan", ar: "أبو سمبل، أسوان" },
    mapQuery: "Abu Simbel Temples",
    coords: { lat: 22.3371195, lng: 31.6257973 },
    hours: {
      checked: "2026-12-19",
      daily: true,
      source: "https://egymonuments.com/details/AbuSimbelTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      seasons: [
        { label: { en: "Summer", ar: "الصيف" }, opens: "06:00", lastEntry: "16:00" },
        { label: { en: "Winter", ar: "الشتاء" }, opens: "06:00", lastEntry: "16:00" },
        { label: { en: "Ramadan", ar: "رمضان" }, opens: "06:00", lastEntry: "16:00" }
      ]
    },
    prices: {
      checked: "2026-12-19",
      currency: { en: "EGP", ar: "ج.م" },
      source: "https://egymonuments.com/details/AbuSimbelTemple",
      sourceName: { en: "Ministry of Tourism and Antiquities ticket page", ar: "صفحة التذاكر بوزارة السياحة والآثار" },
      tiers: {
        other: { label: { en: "Other nationalities", ar: "جنسيات أخرى" }, adult: 822, student: 445.5 },
        egyptian: { label: { en: "Egyptian", ar: "مصري" }, adult: 30.5, student: 10.5 }
      },
      note: { en: "On 22 February and 22 October the Ministry sells a separate alignment-day ticket at 1,272 EGP for a non-Egyptian adult.", ar: "في 22 فبراير و22 أكتوبر الوزارة بتبيع تذكرة منفصلة لتعامد الشمس بـ1272 جنيه للأجنبي البالغ." }
    }
  }
];

/* The milestones under the history on site.html, and the three sites that lead
   the homepage. Both live here so the page files stay free of content.
   Every milestone is drawn from the history text above, nothing else. */
window.FEATURED_SITES = ["saladin-citadel", "al-azhar-mosque", "qaitbay-citadel"];

window.SITE_TIMELINES = {
  "al-hakim-mosque": [
    {
      year: { en: "380 AH / 990 AD", ar: "380 هـ / 990 م" },
      title: { en: "Building starts", ar: "بداية البناء" },
      text: {
        en: "The Fatimid Caliph Al-Aziz Billah begins the mosque.",
        ar: "يبدأ الخليفة الفاطمي العزيز بالله بناء المسجد."
      }
    },
    {
      year: { en: "403 AH / 1013 AD", ar: "403 هـ / 1013 م" },
      title: { en: "His son finishes it", ar: "ابنه يكمل البناء" },
      text: {
        en: "Caliph Al-Hakim bi-Amr Allah, son of Al-Aziz, completes the mosque.",
        ar: "يكتمل المسجد على يد الخليفة الحاكم بأمر الله، ابن العزيز بالله."
      }
    },
    {
      year: { en: "The plan", ar: "التخطيط" },
      title: { en: "A courtyard and four porticos", ar: "صحن وأربعة أروقة" },
      text: {
        en: "An open courtyard in the middle, ringed by four porticos whose arches carry the wooden roof.",
        ar: "ساحة مفتوحة في الوسط تحيط بها أربعة أروقة، أقواسها تحمل السقف الخشبي."
      }
    }
  ],
  "saladin-citadel": [
    {
      year: { en: "572-579 AH / 1176-1183 AD", ar: "572-579 هـ / 1176-1183 م" },
      title: { en: "Saladin begins the walls", ar: "صلاح الدين يبدأ البناء" },
      text: {
        en: "Saladin starts the citadel, but it is not finished in his lifetime.",
        ar: "يبدأ صلاح الدين بناء القلعة، لكنها لا تكتمل في حياته."
      }
    },
    {
      year: { en: "604 AH / 1207 AD", ar: "604 هـ / 1207 م" },
      title: { en: "Sultan Al-Kamil completes it", ar: "السلطان الكامل يكملها" },
      text: {
        en: "Al-Kamil ibn Al-Adil finishes the building.",
        ar: "يكمل البناء السلطان الكامل بن العادل."
      }
    },
    {
      year: { en: "After that", ar: "بعد ذلك" },
      title: { en: "The seat of power", ar: "مقر الحكم" },
      text: {
        en: "The citadel stays the seat of power in Egypt until the reign of Khedive Ismail.",
        ar: "تظل القلعة مقر السلطة في مصر حتى عهد الخديوي إسماعيل."
      }
    }
  ],
  "al-azhar-mosque": [
    {
      year: { en: "361 AH / 972 AD", ar: "361 هـ / 972 م" },
      title: { en: "Jawhar al-Siqilli builds it", ar: "جوهر الصقلي يبنيها" },
      text: {
        en: "The first Friday prayer of Ramadan is held in the new mosque that year, and it is named Al-Azhar after Lady Fatima al-Zahra.",
        ar: "تُقام فيه أول صلاة جمعة في رمضان في العام نفسه، ويُسمى الأزهر نسبة إلى السيدة فاطمة الزهراء."
      }
    },
    {
      year: { en: "The first plan", ar: "التخطيط الأول" },
      title: { en: "Three porticos", ar: "ثلاثة أروقة" },
      text: {
        en: "The original layout is an open courtyard surrounded by three porticos.",
        ar: "كان تصميمه الأولي ساحة مفتوحة تحيط بها ثلاثة أروقة."
      }
    },
    {
      year: { en: "The centuries after", ar: "القرون التالية" },
      title: { en: "Additions and restorations", ar: "إضافات وترميم" },
      text: {
        en: "Work on the mosque continues through the Fatimid period and the eras that follow it.",
        ar: "تستمر أعمال الترميم والإضافات خلال الفترة الفاطمية وفي العصور التي تلتها."
      }
    }
  ],
  "baybars-mosque": [
    {
      year: { en: "665 AH / 1266 AD", ar: "665 هـ / 1266 م" },
      title: { en: "Baybars begins the mosque", ar: "بيبرس يبدأ المسجد" },
      text: {
        en: "Al-Zahir Baybars Al-Bunduqdari starts building on about three feddans, some 12,600 square metres.",
        ar: "يبدأ الظاهر بيبرس البندقداري البناء على مساحة تقارب ثلاثة فدادين، أي نحو 12,600 متر مربع."
      }
    },
    {
      year: { en: "658-676 AH / 1260-1277 AD", ar: "658-676 هـ / 1260-1277 م" },
      title: { en: "The Mamluk sultan's reign", ar: "عهد السلطان المملوكي" },
      text: {
        en: "The mosque belongs to the reign of Al-Zahir Baybars, one of the oldest of the Mamluk era.",
        ar: "ينتمي المسجد إلى عهد الظاهر بيبرس، وهو من أقدم مساجد العصر المملوكي."
      }
    },
    {
      year: { en: "For long after", ar: "لفترة طويلة بعدها" },
      title: { en: "Rites and ceremonies", ar: "الطقوس والاحتفالات" },
      text: {
        en: "It keeps hosting religious ceremonies for a long period.",
        ar: "يستمر في استضافة الطقوس الدينية لفترة طويلة."
      }
    }
  ],
  "gayer-anderson-museum": [
    {
      year: { en: "Ottoman era", ar: "العصر العثماني" },
      title: { en: "Two houses, side by side", ar: "منزلان متجاوران" },
      text: {
        en: "Two separate houses are built next to each other during the Ottoman era.",
        ar: "يُبنى منزلان منفصلان متجاوران خلال العصر العثماني."
      }
    },
    {
      year: { en: "The design", ar: "التصميم" },
      title: { en: "An oriental house", ar: "بيت شرقي" },
      text: {
        en: "The two houses together are known for their oriental architectural design, one of the reasons the museum is among Egypt's most important Islamic monuments.",
        ar: "يُعرف المنزلان معًا بتصميمهما المعماري الشرقي، وهو أحد أسباب اعتبار المتحف من أهم المعالم الإسلامية في مصر."
      }
    }
  ],
  "museum-of-islamic-art": [
    {
      year: { en: "1869", ar: "1869" },
      title: { en: "The idea of a museum", ar: "فكرة المتحف" },
      text: {
        en: "The idea of establishing the museum begins during the reign of Khedive Ismail.",
        ar: "تبدأ فكرة إنشاء المتحف خلال عهد الخديوي إسماعيل."
      }
    },
    {
      year: { en: "The collection", ar: "المجموعة" },
      title: { en: "Art from across the Islamic world", ar: "فنون من العالم الإسلامي" },
      text: {
        en: "Egypt, India, China, Andalusia, the Levant, the Arabian Peninsula and North Africa.",
        ar: "مصر والهند والصين والأندلس وبلاد الشام وشبه الجزيرة العربية وشمال أفريقيا."
      }
    },
    {
      year: { en: "Today", ar: "الآن" },
      title: { en: "The largest of its kind", ar: "الأكبر من نوعه" },
      text: {
        en: "The largest museum of Islamic antiquities in the world.",
        ar: "أكبر متحف للآثار الإسلامية في العالم."
      }
    }
  ],
  "al-ghuri-agency": [
    {
      year: { en: "909 AH / 1504-1505 AD", ar: "909 هـ / 1504-1505 م" },
      title: { en: "Sultan al-Ghuri builds the wikala", ar: "الغوري يبني الوكالة" },
      text: {
        en: "Part of his building complex in the Al-Ghuriya area of historic Cairo.",
        ar: "ضمن مجموعته المعمارية في منطقة الغورية بالقاهرة التاريخية."
      }
    },
    {
      year: { en: "Trade", ar: "التجارة" },
      title: { en: "Goods below, lodgers above", ar: "بضائع تحت وسكن فوق" },
      text: {
        en: "Merchandise is stored and traded on the lower floors; the upper floors are rented apartments.",
        ar: "كانت البضائع تُخزّن وتُتداول في الطوابق السفلية، أما الطوابق العليا فكانت شققًا للإيجار."
      }
    },
    {
      year: { en: "Today", ar: "الآن" },
      title: { en: "Workshops in the courtyard", ar: "ورش في الفناء" },
      text: {
        en: "Five storeys around a rectangular courtyard, one of the best-preserved wikala buildings in Cairo, now housing craft workshops.",
        ar: "خمسة طوابق حول فناء مستطيل، ومن أفضل الوكالات المحفوظة في القاهرة، وتضم اليوم ورشًا للحرفيين."
      }
    }
  ],
  "wasila-house": [
    {
      year: { en: "1074 AH / 1664 AD", ar: "1074 هـ / 1664 م" },
      title: { en: "The Kinani brothers build it", ar: "الأخوان الكناني يبنيانه" },
      text: {
        en: "Abdul Haq and Lutfi Muhammad al-Kinani build the house in the Ottoman era.",
        ar: "يبني المنزل عبد الحق ولطفي محمد الكناني في العصر العثماني."
      }
    },
    {
      year: { en: "19th century", ar: "القرن التاسع عشر" },
      title: { en: "Lady Wasila, its last resident", ar: "السيدة وسيلة، آخر ساكنيه" },
      text: {
        en: "Wasila Khatoun lives there from the beginning of the 19th century, and the house takes her name.",
        ar: "تسكنها السيدة وسيلة خاتون منذ بداية القرن التاسع عشر الميلادي، ويحمل البيت اسمها."
      }
    },
    {
      year: { en: "The entrance", ar: "المدخل" },
      title: { en: "Onto Al-Sitt Wasila Alley", ar: "على زقاق الست وسيلة" },
      text: {
        en: "The door of the house opens onto the alley that carries her name.",
        ar: "يطل مدخل البيت على زقاق الست وسيلة."
      }
    }
  ],
  "rawda-nilometer": [
    {
      year: { en: "247 AH / 861 AD", ar: "247 هـ / 861 م" },
      title: { en: "Al-Mutawakkil orders it built", ar: "المتوكل يأمر ببنائه" },
      text: {
        en: "Built on the island of Rawda by order of the Abbasid Caliph Al-Mutawakkil.",
        ar: "بُني على جزيرة الروضة بأمر الخليفة العباسي المتوكل على الله."
      }
    },
    {
      year: { en: "Every flood", ar: "كل فيضان" },
      title: { en: "Measuring the Nile", ar: "قياس النيل" },
      text: {
        en: "It measures the level of the flood, which fixed how much water was coming in that year.",
        ar: "كان يقيس مستوى الفيضان، مما يحدد كمية المياه الواردة في ذلك العام."
      }
    }
  ],
  "al-jeddawi-agency": [
    {
      year: { en: "1184 AH / 1770 AD", ar: "1184 هـ / 1770 م" },
      title: { en: "Hassan Bek takes Jeddah", ar: "حسن بك يتولى جدة" },
      text: {
        en: "He is given the Emirate of Jeddah, and the name Al-Jeddawi stays with him.",
        ar: "يتولى إمارة جدة، ويلتصق به اسم الجدّاوي."
      }
    },
    {
      year: { en: "1207 AH / 1792 AD", ar: "1207 هـ / 1792 م" },
      title: { en: "The agency is built in Esna", ar: "بناء الوكالة في إسنا" },
      text: {
        en: "Evidence of the economic prosperity Esna enjoyed in the 18th century.",
        ar: "دليل على الازدهار الاقتصادي الذي شهدته إسنا في القرن الثامن عشر."
      }
    }
  ],
  "qaitbay-citadel": [
    {
      year: { en: "882-884 AH / 1477-1479 AD", ar: "882-884 هـ / 1477-1479 م" },
      title: { en: "Qaitbay builds the citadel", ar: "قايتباي يبني القلعة" },
      text: {
        en: "Sultan Al-Ashraf Abu Al-Nasr Qaitbay Al-Mahmudi builds it in Anfoushi, west of Alexandria.",
        ar: "بناها السلطان الأشرف أبو النصر قايتباي المحمودي في الأنفوشي غرب الإسكندرية."
      }
    },
    {
      year: { en: "The site", ar: "الموقع" },
      title: { en: "Once Pharos Island", ar: "جزيرة فاروس سابقًا" },
      text: {
        en: "It stands on what was Pharos Island.",
        ar: "تقع على ما كان يعرف بجزيرة فاروس."
      }
    },
    {
      year: { en: "The plan", ar: "التخطيط" },
      title: { en: "Sea on three sides", ar: "البحر من ثلاث جهات" },
      text: {
        en: "A rectangular area surrounded by the sea on three sides, with a main entrance of two towers on the south-west side.",
        ar: "مساحة مستطيلة يحيط بها البحر من ثلاث جهات، ولها مدخل رئيسي على الجانب الجنوبي الغربي على شكل برجين."
      }
    }
  ],
  "jamal-al-din-house": [
    {
      year: { en: "1047 AH / 1637 AD", ar: "1047 هـ / 1637 م" },
      title: { en: "The house is dated", ar: "تاريخ البيت" },
      text: {
        en: "The house of Jamal al-Din \u201cShahbandar\u201d, the great, in Egypt.",
        ar: "بيت جمال الدين \u201cشاهبندر\u201d الكبير في مصر."
      }
    },
    {
      year: { en: "Where it stands", ar: "موقعه" },
      title: { en: "Khashqadam Alley", ar: "زقاق خشقدم" },
      text: {
        en: "Off Al-Muizz li-Din Allah Street, in the Al-Ghuriya area of central Cairo.",
        ar: "متفرع من شارع المعز لدين الله في منطقة الغورية بوسط القاهرة."
      }
    },
    {
      year: { en: "Today", ar: "الآن" },
      title: { en: "A listed historic building", ar: "مبنى تاريخي مسجل" },
      text: {
        en: "Considered one of Egypt's significant historical buildings.",
        ar: "يُعتبر من المباني التاريخية الهامة في مصر."
      }
    }
  ]
};

/* the two lists above are joined to the sites here, so a site keeps one entry */
window.SITES.forEach(function (site) {
  if (window.SITE_TIMELINES[site.slug]) {
    site.timeline = window.SITE_TIMELINES[site.slug];
  }
});
