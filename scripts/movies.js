//   { title: "", type: "", Count: true, year: 2026, poster: "", rating: 0, file: "", url: "" },
//
//   title: a film címe
//   Count: false → a cím vagy a teljes kategória kimarad a statisztikából.
//   A kártya ilyenkor is látható és kereshető. Ha nincs Count, az értéke true.
//   A kategória Count: false beállítása az összes benne lévő címre érvényes.
//
//   type: ""                → a kategória típusa, ha az sincs megadva, akkor film
//   type: "movie"           → film
//   type: "series"          → élőszereplős sorozat
//   type: "3d-movie"        → 3D film
//   type: "3d-series"       → 3D sorozat
//   type: "animated-movie"  → rajzolt film
//   type: "animated-series" → rajzolt sorozat
//
//   year: a megjelenés éve
//   poster: a kép neve az images mappában, .jpg nélkül (más kiterjesztésnél írd ki teljesen)
//   rating: 1-5 (csillag), 0 = nincs csillag
//   file: helyi film neve a filmek mappából (csak ha LOCAL_FILES_ENABLED = true)
//   url: online link a Megnézem gombhoz
//   Opcionális még: search (Google keresés szövege), codec, info

const LOCAL_FILES_ENABLED = false; // true, ha a filmek már a filmek mappában vannak

const SECTIONS = [
    {
        title: "Kiemelt Kedvenc Filmek",
        Count: true,
        rows: [
            [
                { title: "Alita: A harc angyala", type: "", year: 2019, poster: "alitaaharcangyala", rating: 5, file: "", url: "" },
                { title: "Alice Csodaországban", type: "", year: 2010, poster: "alicecsodaorszagban", rating: 5, file: "", url: "" },
                { title: "Alice Tükörországban", type: "", year: 2016, poster: "alicetukororszagban", rating: 5, file: "", url: "" },
                { title: "Szárnyas fejvadász 2049", type: "", year: 2017, poster: "szarnyasfejvadasz2", rating: 5, file: "", url: "" },
                { title: "Dredd", type: "", year: 2012, poster: "dredd", rating: 5, file: "", url: "" },
                { title: "Lucy", type: "", year: 2014, poster: "lucy", rating: 5, file: "", url: "" },
                { title: "A texasi láncfűrészes - Az örökség", type: "", year: 2013, poster: "atexaszilancfureszes", rating: 5, file: "", url: "" },
                { title: "Pokoli futam", type: "", year: 2013, poster: "pokolifutam", rating: 5, file: "", url: "" },
                { title: "Vasököl", type: "", year: 2011, poster: "vasokol", rating: 5, file: "", url: "" },
                { title: "Mentőexpedíció", type: "", year: 2015, poster: "mentoexpedicio", rating: 5, file: "", url: "" },
                { title: "Need for Speed", type: "", year: 2014, poster: "needforspeed", rating: 5, file: "", url: "" },
                { title: "Bíborhegy", type: "", year: 2015, poster: "biborhegy", rating: 5, file: "", url: "" },
                { title: "B13 - A bűnös negyed", type: "", year: 2004, poster: "b13", rating: 5, file: "", url: "" },
                { title: "B13 - Ultimatum", type: "", year: 2009, poster: "b132", rating: 5, file: "", url: "" },
                { title: "Lopott idő", type: "", year: 2011, poster: "lopottido", rating: 5, file: "", url: "" },
                { title: "Hardcore Henry", type: "", year: 2015, poster: "hardcorehenry", rating: 5, file: "", url: "" },
                { title: "Léon, a profi", type: "", year: 1994, poster: "leonaprofi", rating: 5, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Különleges Egy-es Filmek",
        Count: true,
        rows: [
            [
                { title: "Bölcsőd lesz a koporsód", type: "", year: 2003, poster: "bolcsodleszakoporsod", rating: 5, file: "", url: "" },
                { title: "Bronxi mese", type: "", year: 1993, poster: "bronximese", rating: 5, file: "", url: "" },
                { title: "Chappie", type: "", year: 2015, poster: "chappie", rating: 4, file: "", url: "" },
                { title: "Az aszfalt királyai", type: "", year: 2019, poster: "aszfaltkiraly", rating: 4, file: "", url: "" },
                { title: "Tenet", type: "", year: 2020, poster: "tenet", rating: 4, file: "", url: "" },
                { title: "Phillips kapitány", type: "", year: 2013, poster: "phillipskapitany", rating: 3, file: "", url: "" },
                { title: "Impérium", type: "", year: 2016, poster: "imperium", rating: 4, file: "", url: "" },
                { title: "Ronin", type: "", year: 1998, poster: "ronin", rating: 4, file: "", url: "" },
                { title: "Ellenséges terület", type: "", year: 2001, poster: "ellensegesterulet", rating: 4, file: "", url: "" },
                { title: "A menü", type: "", year: 2022, poster: "amenu", rating: 3, file: "", url: "" },
                { title: "Frankenstein", type: "", year: 2025, poster: "frankeinstein", rating: 4, file: "", url: "" },
                { title: "Az ismeretlen Drakula", type: "", year: 2014, poster: "azismeretlendrakula", rating: 4, file: "", url: "" },
                { title: "Halálhajó", type: "", year: 1997, poster: "halalhajo", rating: 4, file: "", url: "" },
                { title: "A torontói ember", type: "", year: 2022, poster: "atorontoiember", rating: 3, file: "", url: "" },
                { title: "Paul", type: "", year: 2011, poster: "paul", rating: 4, file: "", url: "" },
                { title: "Üsd, vágd, focizzál!", type: "", year: 2001, poster: "shaolinfoci", rating: 4, file: "", url: "" },
                { title: "Az 5. hullám", type: "", year: 2016, poster: "5hullam", rating: 4, file: "", url: "" },
                { title: "Kémecském", type: "", year: 2020, poster: "kemecskem", rating: 4, file: "", url: "" },
                { title: "Kék bálna", type: "", year: 2021, poster: "kekbalna", rating: 4, file: "", url: "" },
                { title: "A Stonehearst Elmegyógyintézet", type: "", year: 2014, poster: "astonehearstelmegyogyintezet", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Különleges Filmek",
        Count: true,
        rows: [
            [
                { title: "Bad Boys - Mire jók a rosszfiúk?", type: "", year: 1995, poster: "badboys", rating: 3, file: "", url: "" },
                { title: "Bad Boys 2. - Már megint a rosszfiúk", type: "", year: 2003, poster: "badboys2", rating: 4, file: "", url: "" },
                { title: "Hitman: A 47-es ügynök", type: "", year: 2015, poster: "hitman", rating: 4, file: "", url: "" },
                { title: "Hitman: A 47-es ügynök", type: "", year: 2007, poster: "hitman2", rating: 3, file: "", url: "" },
                { title: "Pokolfajzat", type: "", year: 2004, poster: "pokolfajzat", rating: 4, file: "", url: "" },
                { title: "Hellboy II - Az Aranyhadsereg", type: "", year: 2008, poster: "pokolfajzat2", rating: 4, file: "", url: "" },
                { title: "Az", type: "", year: 2017, poster: "az", rating: 5, file: "", url: "" },
                { title: "Az - Második fejezet", type: "", year: 2019, poster: "az2", rating: 3, file: "", url: "" },
                { title: "Szemfényvesztők", type: "", year: 2013, poster: "szemfenyvesztok", rating: 4, file: "", url: "" },
                { title: "Szemfényvesztők 2", type: "", year: 2016, poster: "szemfenyvesztok2", rating: 4, file: "", url: "" },
                { title: "Zombieland", type: "", year: 2009, poster: "zombieland", rating: 4, file: "", url: "" },
                { title: "Zombieland 2. - A második lövés", type: "", year: 2019, poster: "zombieland2", rating: 4, file: "", url: "" },
                { title: "Fák jú, Tanár úr!", type: "", year: 2013, poster: "fakjutanarur", rating: 4, file: "", url: "" },
                { title: "Fák jú Tanár úr! 2", type: "", year: 2015, poster: "fakjutanarur2", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Romantikus Vígjáték Filmek",
        Count: true,
        rows: [
            [
                { title: "Micsoda srác ez a lány", type: "", year: 2006, poster: "micsodasracezalany", rating: 4, file: "", url: "" },
                { title: "Miről álmodik a lány?", type: "", year: 2003, poster: "mirolalmodikalany", rating: 4, file: "", url: "" },
                { title: "10 dolog, amit utálok benned", type: "", year: 1999, poster: "10dologamitutalokbenned", rating: 4, file: "", url: "" },
                { title: "Szüzet szüntess", type: "", year: 2004, poster: "szuzetszuntess", rating: 4, file: "", url: "" },
                { title: "Eurotúra", type: "", year: 2004, poster: "eurotura", rating: 4, file: "", url: "" },
                { title: "Barátnőt felveszünk", type: "", year: 2023, poster: "baratnotfelveszunk", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Sima Filmek",
        Count: true,
        rows: [
            [
                { title: "Különösen veszélyes bűnözők", type: "", year: 2021, poster: "rednotice", rating: 4, file: "", url: "" },
                { title: "Forrest Gump", type: "", year: 1994, poster: "forestgump", rating: 4, file: "", url: "" },
                { title: "101 kiskutya", type: "", year: 1996, poster: "101kiskutya", rating: 5, file: "", url: "" },
                { title: "Szárnyas fejvadász", type: "", year: 1982, poster: "szarnyasfejvadasz", rating: 4, file: "", url: "" },
                { title: "Garfield", type: "", year: 2004, poster: "garfield", rating: 4, file: "", url: "" },
                { title: "Garfield 2", type: "", year: 2006, poster: "garfield2", rating: 4, file: "", url: "" },
                { title: "Sonic, a sündisznó", type: "", year: 2020, poster: "sonic", rating: 4, file: "", url: "" },
                { title: "Sonic, a sündisznó 2", type: "", year: 2022, poster: "sonic2", rating: 4, file: "", url: "" },
                { title: "Mi kell a nőnek?", type: "", year: 2000, poster: "mikellanonek", rating: 3, file: "", url: "" },
                { title: "King Kong", type: "", year: 2005, poster: "kingkong", rating: 4, file: "", url: "" },
                { title: "Kong: Koponya-sziget", type: "", year: 2017, poster: "kingkong2", rating: 4, file: "", url: "" },
                { title: "Godzilla Kong ellen", type: "", year: 2021, poster: "godzilla2", rating: 3, file: "", url: "" },
                { title: "Godzilla", type: "", year: 2014, poster: "godzilla", rating: 3, file: "", url: "" },
                { title: "A kocka", type: "", year: 1997, poster: "akocka", rating: 2, file: "", url: "" },
                { title: "Kocka 2. - Hiperkocka", type: "", year: 2002, poster: "akocka2", rating: 2, file: "", url: "" },
                { title: "Kocka 3", type: "", year: 2004, poster: "akocka3", rating: 2, file: "", url: "" },
                { title: "Kézipoggyász", type: "", year: 2024, poster: "kezipoggyasz", rating: 3, file: "", url: "" },
                { title: "Wonka", type: "", year: 2023, poster: "wonka", rating: 2, file: "", url: "" },
            ]
        ]
    },
    {
        title: "Paródia Filmek",
        Count: true,
        rows: [
            [
                { title: "Horrorra akadva, avagy tudom, kit ettél tavaly nyárson", type: "", year: 2000, poster: "horrorraakadva", rating: 4, file: "", url: "" },
                { title: "Horrorra akadva 2", type: "", year: 2001, poster: "horrorraakadva2", rating: 5, file: "", url: "" },
                { title: "Horrorra akadva 3", type: "", year: 2003, poster: "horrorraakadva3", rating: 4, file: "", url: "" },
                { title: "Horrorra akadva 4", type: "", year: 2006, poster: "horrorraakadva4", rating: 4, file: "", url: "" },
                { title: "Horrorra akadva 5", type: "", year: 2013, poster: "horrorraakadva5", rating: 3, file: "", url: "" },
                { title: "Spárta a köbön", type: "", year: 2008, poster: "spartaakobon", rating: 4, file: "", url: "" },
                { title: "Csajozós film", type: "", year: 2006, poster: "csajozosfilm", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Szinkron Nélküli Filmek",
        Count: true,
        rows: [
            [
                { title: "Kalasnyikov", type: "", year: 2020, poster: "kalashnikov", rating: 4, file: "", url: "" },
                { title: "Sniper: The White Raven", type: "", year: 2022, poster: "sniperafeherhollo", rating: 4, file: "", url: "" },
                { title: "Nézd, ki van itt", type: "", year: 2015, poster: "nezdkivanitt", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Kedvenc Sorozatok",
        Count: true,
        type: "series",
        rows: [
            [
                { title: "A nagy pénzrablás", type: "series", year: 2017, poster: "anagypenzrablas", rating: 5, file: "", url: "" },
                { title: "Totál szívás", type: "series", year: 2008, poster: "totalszivas", rating: 5, file: "", url: "" },
                { title: "Wednesday", type: "series", year: 2022, poster: "wednesday", rating: 4, file: "", url: "" },
                { title: "Az olajügynök", type: "series", year: 2024, poster: "azolajugynok", rating: 4, file: "", url: "" },
                { title: "Tulsa királya", type: "series", year: 2022, poster: "tulsakiralya", rating: 0, file: "", url: "" },
                { title: "Mr. Robot", type: "series", year: 2015, poster: "mrrobot", rating: 0, file: "", url: "" },
                { title: "Miért ölnek a nők?", type: "series", year: 2019, poster: "miertolnekanok", rating: 0, file: "", url: "" },
                { title: "Nyerd meg az életed", type: "series", year: 2021, poster: "squidgame", rating: 0, file: "", url: "" },
                { title: "Fehér hó", type: "series", year: 2017, poster: "snowfall", rating: 4, file: "", url: "" },
                { title: "Ted", type: "series", year: 2024, poster: "ted3", rating: 4, file: "", url: "" },
                { title: "A nép szolgája", type: "series", year: 2015, poster: "sluhanarodu", rating: 0, file: "", url: "" },
                { title: "Wayne", type: "series", year: 2019, poster: "wayne", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Kedvenc Film Sorozatok",
        Count: true,
        rows: [
            [
                { title: "Fűrész", type: "", year: 2004, poster: "furesz", rating: 4, file: "", url: "" },
                { title: "Fűrész II", type: "", year: 2005, poster: "furesz2", rating: 4, file: "", url: "" },
                { title: "Fűrész III", type: "", year: 2006, poster: "furesz3", rating: 5, file: "", url: "" },
                { title: "Fűrész IV", type: "", year: 2007, poster: "furesz4", rating: 4, file: "", url: "" },
                { title: "Fűrész V", type: "", year: 2008, poster: "furesz5", rating: 4, file: "", url: "" },
                { title: "Fűrész VI", type: "", year: 2009, poster: "furesz6", rating: 4, file: "", url: "" },
                { title: "Fűrész 3D", type: "", year: 2010, poster: "furesz7", rating: 5, file: "", url: "" },
                { title: "Fűrész: Újra játékban", type: "", year: 2017, poster: "furesz8", rating: 3, file: "", url: "" },
                { title: "Spirál: Fűrész hagyatéka", type: "", year: 2021, poster: "furesz9", rating: 2, file: "", url: "" },
                { title: "Fűrész X", type: "", year: 2023, poster: "furesz10", rating: 2, file: "", url: "" },
            ],
            [
                { title: "Avatar", type: "", year: 2009, poster: "avatar", rating: 5, file: "", url: "" },
                { title: "Avatar: A víz útja", type: "", year: 2022, poster: "avatar2", rating: 5, file: "A", url: "" },
                { title: "Avatar: Tűz és Hamu", type: "", year: 2025, poster: "avatar3", rating: 4, file: "", url: "" },
            ],
            [
                { title: "Alkonyat", type: "", year: 2008, poster: "alkonyat", rating: 5, file: "", url: "" },
                { title: "Alkonyat - Újhold", type: "", year: 2009, poster: "alkonyat2", rating: 5, file: "", url: "" },
                { title: "Alkonyat - Napfogyatkozás", type: "", year: 2010, poster: "alkonyat3", rating: 4, file: "", url: "" },
                { title: "Alkonyat: Hajnalhasadás", type: "", year: 2011, poster: "alkonyat4", rating: 4, file: "", url: "" },
                { title: "Alkonyat: Hajnalhasadás 2", type: "", year: 2012, poster: "alkonyat5", rating: 3, file: "", url: "" },
            ],
            [
                { title: "Taxi", type: "", year: 1998, poster: "taxi", rating: 5, file: "", url: "" },
                { title: "Taxi 2", type: "", year: 2000, poster: "taxi2", rating: 5, file: "", url: "" },
                { title: "Taxi 3", type: "", year: 2003, poster: "taxi3", rating: 5, file: "", url: "" },
                { title: "Taxi 4", type: "", year: 2007, poster: "taxi4", rating: 4, file: "", url: "" },
                { title: "Taxi 5", type: "", year: 2018, poster: "taxi5", rating: 3, file: "", url: "" },
            ],
            [
                { title: "Halálos iramban", type: "", year: 2001, poster: "halalosiramban", rating: 4, file: "", url: "" },
                { title: "Halálosabb iramban", type: "", year: 2003, poster: "halalosiramban2", rating: 4, file: "", url: "" },
                { title: "Halálos iramban: Tokiói hajsza", type: "", year: 2006, poster: "halalosiramban3", rating: 5, file: "", url: "" },
                { title: "Halálos iram", type: "", year: 2009, poster: "halalosiramban4", rating: 4, file: "", url: "" },
                { title: "Halálos iramban: Ötödik sebesség", type: "", year: 2011, poster: "halalosiramban5", rating: 4, file: "", url: "" },
                { title: "Halálos iramban 6", type: "", year: 2013, poster: "halalosiramban6", rating: 3, file: "", url: "" },
                { title: "Halálos iramban 7", type: "", year: 2015, poster: "halalosiramban7", rating: 5, file: "", url: "" },
                { title: "Halálos iramban 8", type: "", year: 2017, poster: "halalosiramban8", rating: 3, file: "", url: "" },
                { title: "Halálos iramban 9", type: "", year: 2021, poster: "halalosiramban9", rating: 3, file: "", url: "" },
                { title: "Halálos iramban 10", type: "", year: 2023, poster: "halalosiramban10", rating: 2, file: "", url: "" },
            ],
            [
                { title: "Transformers", type: "", year: 2007, poster: "transformers", rating: 5, file: "", url: "" },
                { title: "Transformers: A bukottak bosszúja", type: "", year: 2009, poster: "transformers2", rating: 4, file: "", url: "" },
                { title: "Transformers: A Hold sötétsége", type: "", year: 2011, poster: "transformers3", rating: 4, file: "", url: "" },
                { title: "Transformers: A kihalás kora", type: "", year: 2014, poster: "transformers4", rating: 4, file: "", url: "" },
                { title: "Transformers: Az utolsó lovag", type: "", year: 2017, poster: "transformers5", rating: 4, file: "", url: "" },
                { title: "Transformers: A fenevadak kora", type: "", year: 2023, poster: "transformers6", rating: 3, file: "", url: "" },
                { title: "ŰrDongó", type: "", year: 2018, poster: "transformers7", rating: 3, file: "", url: "" },
            ],
            [
                { title: "A majmok bolygója: Lázadás", type: "", year: 2011, poster: "amajmokbolygoja", rating: 4, file: "", url: "" },
                { title: "A majmok bolygója: Forradalom", type: "", year: 2014, poster: "amajmokbolygoja2", rating: 4, file: "", url: "" },
                { title: "A majmok bolygója: Háború", type: "", year: 2017, poster: "amajmokbolygoja3", rating: 4, file: "", url: "" },
                { title: "A majmok bolygója: A birodalom", type: "", year: 2024, poster: "amajmokbolygoja4", rating: 3, file: "", url: "" },
            ],
            [
                { title: "Amerikai pite", type: "", year: 1999, poster: "amerikaipite", rating: 4, file: "", url: "" },
                { title: "Amerikai pite 2", type: "", year: 2001, poster: "amerikaipite2", rating: 4, file: "", url: "" },
                { title: "Amerikai pite: Az esküvő", type: "", year: 2003, poster: "amerikaipite3", rating: 3, file: "", url: "" },
                { title: "Amerikai pite 4. - A zenetáborban", type: "", year: 2005, poster: "amerikaipite4", rating: 4, file: "", url: "" },
                { title: "Amerikai pite 5. - Pucér maraton", type: "", year: 2006, poster: "amerikaipite5", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Adam Sandler Filmek",
        Count: true,
        rows: [
            [
                { title: "Nagyfiúk", type: "", year: 2010, poster: "nagyfiuk", rating: 5, file: "", url: "" },
                { title: "Nagyfiúk 2", type: "", year: 2013, poster: "nagyfiuk2", rating: 5, file: "", url: "" },
                { title: "Kavarás", type: "", year: 2014, poster: "kavaras", rating: 5, file: "", url: "" },
                { title: "Ne szórakozz Zohannal", type: "", year: 2008, poster: "neszorakozzzohannal", rating: 5, file: "", url: "" },
                { title: "Apa ég!", type: "", year: 2012, poster: "apaeg", rating: 4, file: "", url: "" },
                { title: "Távkapcs", type: "", year: 2006, poster: "tavkapcs", rating: 4, file: "", url: "" },
                { title: "Kellékfeleség", type: "", year: 2011, poster: "kellekfeleseg", rating: 4, file: "", url: "" },
                { title: "Az 50 első randi", type: "", year: 2004, poster: "50elsorandi", rating: 4, file: "", url: "" },
                { title: "Férj és férj", type: "", year: 2007, poster: "ferjesferj", rating: 4, file: "", url: "" },
                { title: "Pixel", type: "", year: 2015, poster: "pixel", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Arnold Schwarzenegger Filmek",
        Count: true,
        rows: [
            [
                { title: "Erőnek erejével", type: "", year: 2013, poster: "eronekerejevel", rating: 4, file: "", url: "" },
                { title: "Terminátor - A halálosztó", type: "", year: 1984, poster: "terminator1", rating: 0, file: "", url: "" },
                { title: "Terminátor 2 - Az ítélet napja", type: "", year: 1991, poster: "terminator2", rating: 0, file: "", url: "" },
                { title: "Terminátor 3 - A gépek lázadása", type: "", year: 2003, poster: "terminator3", rating: 0, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Brad Pitt Filmek",
        Count: true,
        rows: [
            [
                { title: "Volt egyszer egy... Hollywood", type: "", year: 2019, poster: "voltegyszeregyhollywood", rating: 4, file: "", url: "" },
                { title: "Z világháború", type: "", year: 2013, poster: "zvilaghaboru", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Bruce Willis Filmek",
        Count: true,
        rows: [
            [
                { title: "Die Hard - Drágán add az életed!", type: "", year: 1988, poster: "diehard", rating: 0, file: "", url: "" },
                { title: "Die Hard 2 - Még drágább az életed", type: "", year: 1990, poster: "diehard2", rating: 0, file: "", url: "" },
                { title: "Die Hard - Az élet mindig drága", type: "", year: 1995, poster: "diehard3", rating: 0, file: "", url: "" },
                { title: "Sin City: A Dame to Kill For", type: "", year: 2014, poster: "sincity", rating: 4, file: "", url: "" },
                { title: "Túszdráma", type: "", year: 2005, poster: "tuszdrama", rating: 4, file: "", url: "" },
                { title: "Nicsak, ki beszél!", type: "", year: 1989, poster: "nicsakkibeszel", rating: 4, file: "", url: "" },
                { title: "Két kopper", type: "", year: 2010, poster: "ketkopper", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Bradley Cooper Filmek",
        Count: true,
        rows: [
            [
                { title: "Másnaposok", type: "", year: 2009, poster: "masnaposok", rating: 4, file: "", url: "" },
                { title: "Másnaposok 2.", type: "", year: 2011, poster: "masnaposok2", rating: 4, file: "", url: "" },
                { title: "Másnaposok 3.", type: "", year: 2013, poster: "masnaposok3", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Billy Bob Thornton Filmek",
        Count: true,
        rows: [
            [
                { title: "Tapló Télapó", type: "", year: 2003, poster: "taplotelapo", rating: 4, file: "", url: "" },
                { title: "Tapló Télapó 2", type: "", year: 2016, poster: "taplotelapo2", rating: 4, file: "", url: "" },
                { title: "Anyámon a tanárom", type: "", year: 2013, poster: "anyamonatanarom", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Ben Stiller Filmek",
        Count: true,
        rows: [
            [
                { title: "Vejedre ütök", type: "", year: 2004, poster: "vejedreutok", rating: 4, file: "", url: "" },
                { title: "Apádra ütök", type: "", year: 2000, poster: "apadrautok", rating: 3, file: "", url: "" },
                { title: "Éjszaka a múzeumban", type: "", year: 2006, poster: "ejszakaamuzeumban", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Christian Bale Filmek",
        Count: true,
        rows: [
            [
                { title: "Amerikai pszichó", type: "", year: 2000, poster: "amerikaipsziho", rating: 3, file: "", url: "" },
                { title: "Batman: Kezdődik!", type: "", year: 2005, poster: "asotetlovag", rating: 4, file: "", url: "" },
                { title: "A sötét lovag", type: "", year: 2008, poster: "asotetlovag2", rating: 4, file: "", url: "" },
                { title: "A sötét lovag - Felemelkedés", type: "", year: 2012, poster: "asotetlovag3", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Chris Tucker Filmek",
        Count: true,
        rows: [
            [
                { title: "Csúcsformában", type: "", year: 1998, poster: "csucsformaban", rating: 4, file: "", url: "" },
                { title: "Csúcsformában 2", type: "", year: 2001, poster: "csucsformaban2", rating: 4, file: "", url: "" },
                { title: "Csúcsformában 3", type: "", year: 2007, poster: "csucsformaban3", rating: 4, file: "", url: "" },
                { title: "Végre péntek", type: "", year: 1995, poster: "vegrepentek", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Christopher Lloyd Filmek",
        Count: true,
        rows: [
            [
                { title: "Vissza a jövőbe", type: "", year: 1985, poster: "visszaajovobe", rating: 4, file: "", url: "" },
                { title: "Vissza a jövőbe II", type: "", year: 1989, poster: "visszaajovobe2", rating: 4, file: "", url: "" },
                { title: "Vissza a jövőbe III", type: "", year: 1990, poster: "visszaajovobe3", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Dwayne Johnson Filmek",
        Count: true,
        rows: [
            [
                { title: "Központi hírszerzés", type: "", year: 2016, poster: "kozpontihirszerzes", rating: 4, file: "", url: "" },
                { title: "San Andreas", type: "", year: 2015, poster: "sanandreas", rating: 4, file: "", url: "" },
                { title: "Baywatch", type: "", year: 2017, poster: "baywatch", rating: 3, file: "", url: "" },
                { title: "Rampage - Tombolás", type: "", year: 2018, poster: "tombolas", rating: 4, file: "", url: "" },
                { title: "Fogtündér", type: "", year: 2010, poster: "fogtunder", rating: 4, file: "", url: "" },
                { title: "Utazás a rejtélyes szigetre", type: "", year: 2012, poster: "utazasarejtelyesszigetre", rating: 3, file: "", url: "" },
                { title: "Dzsungeltúra", type: "", year: 2021, poster: "dzsungeltura", rating: 4, file: "", url: "" },
                { title: "A Skorpiókirály", type: "", year: 2002, poster: "askorpiokiraly", rating: 4, file: "", url: "" },
                { title: "Felhőkarcoló", type: "", year: 2018, poster: "felhokarcolo", rating: 3, file: "", url: "" },
                { title: "Pain and Gain", type: "", year: 2013, poster: "painandgain", rating: 4, file: "", url: "" },
                { title: "Csapda", type: "", year: 2013, poster: "csapda", rating: 4, file: "", url: "" },
                { title: "A Boszorkány-hegy", type: "", year: 2009, poster: "aboszorkanyhegy", rating: 3, file: "", url: "" },
                { title: "Doom", type: "", year: 2005, poster: "doom", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Daniel Craig Filmek",
        Count: true,
        rows: [
            [
                { title: "Casino Royale", type: "", year: 2006, poster: "jamesbond", rating: 5, file: "", url: "" },
                { title: "A Quantum csendje", type: "", year: 2008, poster: "jamesbond2", rating: 4, file: "", url: "" },
                { title: "Skyfall", type: "", year: 2012, poster: "jamesbond3", rating: 4, file: "", url: "" },
                { title: "Spectre - A Fantom visszatér", type: "", year: 2015, poster: "jamesbond4", rating: 4, file: "", url: "" },
                { title: "Nincs idő meghalni", type: "", year: 2021, poster: "jamesbond5", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Eddie Murphy Filmek",
        Count: true,
        rows: [
            [
                { title: "Norbit", type: "", year: 2007, poster: "norbit", rating: 4, file: "", url: "" },
                { title: "Bölcsek kövére", type: "", year: 1996, poster: "bolcsekkovere", rating: 4, file: "", url: "" },
                { title: "Dr. Dolittle", type: "", year: 1998, poster: "drdolittle", rating: 4, file: "", url: "" },
                { title: "Dr. Dolittle 2", type: "", year: 2001, poster: "drdolittle2", rating: 4, file: "", url: "" },
                { title: "Ezer szó", type: "", year: 2012, poster: "ezerszo", rating: 4, file: "", url: "" },
                { title: "Az üresfejű", type: "", year: 2008, poster: "azuresfeju", rating: 4, file: "", url: "" },
                { title: "Amerikába jöttem", type: "", year: 1988, poster: "amerikabajottem", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Ice Cube Filmek",
        Count: true,
        rows: [
            [
                { title: "Tor-túra", type: "", year: 2005, poster: "tortura", rating: 4, file: "", url: "" },
                { title: "21 Jump Street - A kopasz osztag", type: "", year: 2012, poster: "21jumpstreet", rating: 4, file: "", url: "" },
                { title: "22 Jump Street", type: "", year: 2014, poster: "22jumpstreet", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Jason Statham Filmek",
        Count: true,
        rows: [
            [
                { title: "A szállító", type: "", year: 2002, poster: "aszallito", rating: 5, file: "", url: "" },
                { title: "A szállító 2", type: "", year: 2005, poster: "aszallito2", rating: 4, file: "", url: "" },
                { title: "A szállító 3", type: "", year: 2008, poster: "aszallito3", rating: 4, file: "", url: "" },
                { title: "A mestergyilkos", type: "", year: 2011, poster: "mestergyilkos", rating: 4, file: "", url: "" },
                { title: "A mestergyilkos 2", type: "", year: 2016, poster: "mestergyilkos2", rating: 4, file: "", url: "" },
                { title: "Harcban élve", type: "", year: 2013, poster: "harcbanelve", rating: 5, file: "", url: "" },
                { title: "Egy igazán dühös ember", type: "", year: 2021, poster: "egyigazanduhosember", rating: 4, file: "", url: "" },
                { title: "Parker", type: "", year: 2013, poster: "parker", rating: 4, file: "", url: "" },
                { title: "Blöff", type: "", year: 2000, poster: "bloff", rating: 5, file: "", url: "" },
                { title: "Kolibri-kód", type: "", year: 2013, poster: "kolibrikod", rating: 4, file: "", url: "" },
                { title: "A kém", type: "", year: 2015, poster: "akem", rating: 4, file: "", url: "" },
                { title: "Meg - Az őscápa", type: "", year: 2018, poster: "meg", rating: 4, file: "", url: "" },
                { title: "Meg 2. - Az árok", type: "", year: 2023, poster: "meg2", rating: 3, file: "", url: "" },
                { title: "A biztonság záloga", type: "", year: 2012, poster: "abiztonsagzaloga", rating: 4, file: "", url: "" },
                { title: "Halálfutam", type: "", year: 2008, poster: "halalfutam", rating: 4, file: "", url: "" },
                { title: "Joker", type: "", year: 2015, poster: "joker_jason", rating: 4, file: "", url: "" },
                { title: "Blitz", type: "", year: 2011, poster: "blitz", rating: 4, file: "", url: "" },
                { title: "Banki meló", type: "", year: 2008, poster: "bankimelo", rating: 4, file: "", url: "" },
                { title: "Crank - Felpörögve", type: "", year: 2006, poster: "crank", rating: 4, file: "", url: "" },
                { title: "Crank 2. - Magasfeszültség", type: "", year: 2009, poster: "crank2", rating: 3, file: "", url: "" },
                { title: "Gépállat SC", type: "", year: 2001, poster: "gepallatsc", rating: 4, file: "", url: "" },
                { title: "The Expendables - A feláldozhatók", type: "", year: 2010, poster: "afelaldozhatok", rating: 4, file: "", url: "" },
                { title: "The Expendables - A feláldozhatók 2", type: "", year: 2012, poster: "afelaldozhatok2", rating: 4, file: "", url: "" },
                { title: "The Expendables - A feláldozhatók 3", type: "", year: 2014, poster: "afelaldozhatok3", rating: 4, file: "", url: "" },
                { title: "Az egyetlen", type: "", year: 2001, poster: "azegyetlen", rating: 3, file: "", url: "" },
                { title: "A méhész", type: "", year: 2024, poster: "amehesz", rating: 3, file: "", url: "" },
                { title: "Fortune hadművelet - A nagy átverés", type: "", year: 2023, poster: "fortunehadmuvelet", rating: 3, file: "", url: "" },
                { title: "A Ravasz, az Agy és két füstölgő puskacső", type: "", year: 1998, poster: "aravaszazagyesketfustolgopuskacso", rating: 2, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Johnny Depp Filmek",
        Count: true,
        rows: [
            [
                { title: "Charlie és a csokigyár", type: "", year: 2005, poster: "csarliesacsokigyar", rating: 4, file: "", url: "" },
                { title: "A Karib-tenger kalózai - A Fekete Gyöngy átka", type: "", year: 2003, poster: "karib", rating: 0, file: "", url: "" },
                { title: "A Karib-tenger kalózai - Holtak kincse", type: "", year: 2006, poster: "karib2", rating: 0, file: "", url: "" },
                { title: "A Karib-tenger kalózai - A világ végén", type: "", year: 2007, poster: "karib3", rating: 0, file: "", url: "" },
                { title: "A Karib-tenger kalózai - Ismeretlen vizeken", type: "", year: 2011, poster: "karib4", rating: 0, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Jackie Chan Filmek",
        Count: true,
        rows: [
            [
                { title: "A karate kölyök", type: "", year: 2010, poster: "akaratekolyok", rating: 4, file: "", url: "" },
                { title: "Jackie Chan: Városi vadász", type: "", year: 1993, poster: "varosivadasz", rating: 4, file: "", url: "" },
                { title: "Új csapás", type: "", year: 2000, poster: "ujcsapas", rating: 4, file: "", url: "" },
                { title: "Balhé Bronxban", type: "", year: 1995, poster: "balhebronxban", rating: 3, file: "", url: "" },
                { title: "Jackie Chan: Az elveszett zsaru", type: "", year: 1998, poster: "azelveszettzsaru", rating: 3, file: "", url: "" },
                { title: "Részeges karatemester 2", type: "", year: 1994, poster: "reszegeskaratemester", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Jim Carrey Filmek",
        Count: true,
        rows: [
            [
                { title: "A minden6ó", type: "", year: 2003, poster: "aminden6o", rating: 4, file: "", url: "" },
                { title: "Ace Ventura: Állati nyomozó", type: "", year: 1994, poster: "aceventura", rating: 3, file: "", url: "" },
                { title: "Ace Ventura 2. - Hív a természet", type: "", year: 1995, poster: "aceventura2", rating: 4, file: "", url: "" },
                { title: "A Maszk", type: "", year: 1994, poster: "amaszk", rating: 3, file: "", url: "" },
                { title: "Dumb és Dumber - Dilibogyók", type: "", year: 1994, poster: "dumbesdumber", rating: 4, file: "", url: "" },
                { title: "Dumb és Dumber kettyó", type: "", year: 2014, poster: "dumbesdumber2", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Jean-Claude Van Damme Filmek",
        Count: true,
        rows: [
            [
                { title: "Tökéletes katona", type: "", year: 1992, poster: "tokeleteskatona", rating: 4, file: "", url: "" },
                { title: "Véres játék", type: "", year: 1988, poster: "veresjatek", rating: 3, file: "", url: "" },
                { title: "Oroszlánszív", type: "", year: 1990, poster: "oroszlansziv", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Josh Hutcherson Filmek",
        Count: true,
        rows: [
            [
                { title: "Zathura - Az űrfogócska", type: "", year: 2005, poster: "zathura", rating: 4, file: "", url: "" },
                { title: "Híd Terabithia földjére", type: "", year: 2007, poster: "hidterabithiafoldjere", rating: 4, file: "", url: "" },
                { title: "Öt éjjel Freddy pizzázójában", type: "", year: 2023, poster: "fnaf", rating: 3, file: "", url: "" },
                { title: "Öt éjjel Freddy pizzázójában 2", type: "", year: 2025, poster: "fnaf2", rating: 2, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Jack Black Filmek",
        Count: true,
        rows: [
            [
                { title: "Rocksuli", type: "", year: 2003, poster: "rocksuli", rating: 4, file: "", url: "" },
                { title: "Libabőr", type: "", year: 2022, poster: "libabor", rating: 4, file: "", url: "" },
                { title: "Gulliver utazásai", type: "", year: 2015, poster: "gulliverutazasai", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Keanu Reeves Filmek",
        Count: true,
        rows: [
            [
                { title: "John Wick", type: "", year: 2014, poster: "johnwick", rating: 0, file: "", url: "" },
                { title: "John Wick: 2. felvonás", type: "", year: 2017, poster: "johnwick2", rating: 0, file: "", url: "" },
                { title: "John Wick: 3. felvonás - Parabellum", type: "", year: 2019, poster: "johnwick3", rating: 0, file: "", url: "" },
                { title: "Féktelenül", type: "", year: 1994, poster: "fektelenul", rating: 0, file: "", url: "" },
                { title: "Mátrix", type: "", year: 1999, poster: "matrix", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Kevin Hart Filmek",
        Count: true,
        rows: [
            [
                { title: "Pofázunk és végünk", type: "", year: 2014, poster: "pofazunkesvegunk", rating: 4, file: "", url: "" },
                { title: "Pofázunk és végünk Miamiban", type: "", year: 2016, poster: "pofazunkesvegunk2", rating: 4, file: "", url: "" },
                { title: "Keményítőkúra", type: "", year: 2015, poster: "kemenyitokura", rating: 3, file: "", url: "" },
                { title: "Esti iskola", type: "", year: 2018, poster: "estiiskola", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Leonardo DiCaprio Filmek",
        Count: true,
        rows: [
            [
                { title: "Titanic", type: "", year: 1997, poster: "titanic", rating: 4, file: "", url: "" },
                { title: "A Wall Street farkasa", type: "", year: 2013, poster: "awallstreetfarkasa", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Liam Neeson Filmek",
        Count: true,
        rows: [
            [
                { title: "A szupercsapat", type: "", year: 2010, poster: "aszupercsapat", rating: 5, file: "", url: "" },
                { title: "Fehér pokol", type: "", year: 2011, poster: "feherpokol", rating: 4, file: "", url: "" },
                { title: "Elrabolva", type: "", year: 2008, poster: "elrabolva", rating: 4, file: "", url: "" },
                { title: "Elrabolva 2", type: "", year: 2012, poster: "elrabolva2", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Mark Wahlberg Filmek",
        Count: true,
        rows: [
            [
                { title: "Ted", type: "", year: 2012, poster: "ted", rating: 4, file: "", url: "" },
                { title: "Ted 2", type: "", year: 2015, poster: "ted2", rating: 4, file: "", url: "" },
                { title: "Orvlövész", type: "", year: 2007, poster: "orvlovesz", rating: 4, file: "", url: "" },
                { title: "Megjött Apuci", type: "", year: 2015, poster: "megjottapuci", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Martin Lawrence Filmek",
        Count: true,
        rows: [
            [
                { title: "Gagyi mami", type: "", year: 2000, poster: "gagyimami", rating: 4, file: "", url: "" },
                { title: "Gagyi mami 2", type: "", year: 2006, poster: "gagyimami2", rating: 4, file: "", url: "" },
                { title: "Gagyi mami 3. - Mint két tojás", type: "", year: 2011, poster: "gagyimami3", rating: 4, file: "", url: "" },
                { title: "Gagyi lovag", type: "", year: 2001, poster: "gagyilovag", rating: 4, file: "", url: "" },
                { title: "Nemzetbiztonság Bt", type: "", year: 2003, poster: "nemzetbiztonsagbt", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Ma Dong-Seok Filmek",
        Count: true,
        rows: [
            [
                { title: "A gengszter, a zsaru és az ördög", type: "", year: 2019, poster: "agengszterazsaruesazordog", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Nicolas Cage Filmek",
        Count: true,
        rows: [
            [
                { title: "Féktelen harag", type: "", year: 2011, poster: "fektelenharag", rating: 4, file: "", url: "" },
                { title: "A szellemlovas", type: "", year: 2007, poster: "aszellemlovas", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Ryan Gosling Filmek",
        Count: true,
        rows: [
            [
                { title: "Drive - Gázt!", type: "", year: 2011, poster: "gazt", rating: 5, file: "", url: "" },
                { title: "Kaliforniai álom", type: "", year: 2018, poster: "kaliforniaialom", rating: 4, file: "", url: "" },
                { title: "Őrült, dilis, szerelem", type: "", year: 2011, poster: "orultdilisszerelem", rating: 3, file: "", url: "" },
                { title: "A Hail Mary-küldetés", type: "", year: 2026, poster: "ahailmarykuldetes", rating: 4, file: "", url: "" },
                { title: "Rendes fickók", type: "", year: 2016, poster: "rendesfickok", rating: 4, file: "", url: "" },
                { title: "Törés", type: "", year: 2007, poster: "tores", rating: 3, file: "", url: "" },
                { title: "Túl a fenyvesen", type: "", year: 2012, poster: "tulafenyvesen", rating: 3, file: "", url: "" },
                { title: "Véres románc", type: "", year: 2010, poster: "veresromanc", rating: 3, file: "", url: "" },
                { title: "A hitetlen", type: "", year: 2001, poster: "ahitetlen", rating: 3, file: "", url: "" },
                { title: "Plasztik szerelem", type: "", year: 2007, poster: "plasztikszerelem", rating: 2, file: "", url: "" },
                { title: "Maradj!", type: "", year: 2005, poster: "maradj", rating: 2, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Rowan Atkinson Filmek",
        Count: true,
        rows: [
            [
                { title: "Johnny English", type: "", year: 2003, poster: "johnnyenglish", rating: 0, file: "", url: "" },
                { title: "Johnny English újratöltve", type: "", year: 2011, poster: "johnnyenglish2", rating: 0, file: "", url: "" },
                { title: "Mr. Bean nyaral", type: "", year: 2007, poster: "mrbeannyaral", rating: 0, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Sylvester Stallone Filmek",
        Count: true,
        rows: [
            [
                { title: "Szupercella", type: "", year: 2013, poster: "szupercella", rating: 4, file: "", url: "" },
                { title: "Állj, vagy lő a mamám!", type: "", year: 1992, poster: "alljvagyloamamam", rating: 4, file: "", url: "" },
                { title: "Szamaritánus", type: "", year: 2022, poster: "szamaritanus", rating: 3, file: "", url: "" },
                { title: "Rambo - Első vér", type: "", year: 1982, poster: "rambo", rating: 0, file: "", url: "" },
                { title: "Rambo II", type: "", year: 1985, poster: "rambo2", rating: 0, file: "", url: "" },
                { title: "Rambo III", type: "", year: 1988, poster: "rambo3", rating: 0, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Sacha Baron Cohen Filmek",
        Count: true,
        rows: [
            [
                { title: "Borat: Kazah nép nagy fehér gyermeke menni művelődni Amerika", type: "", year: 2006, poster: "borat", rating: 4, file: "", url: "" },
                { title: "Borat utólagos mozifilm", type: "", year: 2020, poster: "borat2", rating: 3, file: "", url: "" },
                { title: "A diktátor", type: "", year: 2012, poster: "adiktator", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Shawn Wayans Filmek",
        Count: true,
        rows: [
            [
                { title: "Feketék fehéren", type: "", year: 2004, poster: "feketekfeheren", rating: 4, file: "", url: "" },
                { title: "Kiscsávó", type: "", year: 2006, poster: "kiscsavo", rating: 4, file: "", url: "" },
                { title: "Ne légy barom, míg iszod a dzsúszod a gettóban", type: "", year: 1996, poster: "nelegybarom", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Tom Cruise Filmek",
        Count: true,
        rows: [
            [
                { title: "Mission: Impossible", type: "", year: 1996, poster: "missionimp", rating: 0, file: "", url: "" },
                { title: "Mission: Impossible II", type: "", year: 2000, poster: "missionimp2", rating: 0, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Tom Hardy Filmek",
        Count: true,
        rows: [
            [
                { title: "Venom", type: "", year: 2018, poster: "venom", rating: 4, file: "", url: "" },
                { title: "Venom 2. - Vérontó", type: "", year: 2021, poster: "venom2", rating: 4, file: "", url: "" },
                { title: "Mad Max - A harag útja", type: "", year: 2015, poster: "madmax", rating: 2, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Vin Diesel Filmek",
        Count: true,
        rows: [
            [
                { title: "Gorillabácsi", type: "", year: 2005, poster: "gorillabacsi", rating: 4, file: "", url: "" },
                { title: "xXx", type: "", year: 2002, poster: "xxx", rating: 4, file: "", url: "" },
                { title: "XXX 2 - A következő fokozat", type: "", year: 2005, poster: "xxx2", rating: 4, file: "", url: "" },
                { title: "xXx: Újra akcióban", type: "", year: 2017, poster: "xxx3", rating: 3, file: "", url: "" },
                { title: "Az utolsó boszorkányvadász", type: "", year: 2015, poster: "azutolsoboszorkanyvadasz", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Will Smith Filmek",
        Count: true,
        rows: [
            [
                { title: "Én, a robot", type: "", year: 2004, poster: "enarobot", rating: 5, file: "", url: "" },
                { title: "Legenda vagyok", type: "", year: 2007, poster: "legendavagyok", rating: 4, file: "", url: "" },
                { title: "Hancock", type: "", year: 2008, poster: "hancock", rating: 4, file: "", url: "" },
                { title: "Men in Black - Sötét zsaruk", type: "", year: 1997, poster: "meninblack", rating: 4, file: "", url: "" },
                { title: "Men in Black - Sötét zsaruk 2", type: "", year: 2002, poster: "meninblack2", rating: 4, file: "", url: "" },
                { title: "Men in Black - Sötét zsaruk 3", type: "", year: 2012, poster: "meninblack3", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Marvel",
        Count: true,
        rows: [
            [
                { title: "Pókember", type: "", year: 2002, poster: "pokember", rating: 4, file: "", url: "" },
                { title: "Pókember 2", type: "", year: 2004, poster: "pokember2", rating: 4, file: "", url: "" },
                { title: "Pókember 3", type: "", year: 2007, poster: "pokember3", rating: 4, file: "", url: "" },
                { title: "Pókember: Irány a Pókverzum!", type: "animated-movie", year: 2018, poster: "pokember5", rating: 5, file: "", url: "" },
                { title: "Pókember: A pókverzumon át", type: "animated-movie", year: 2023, poster: "pokember6", rating: 4, file: "", url: "" },
                { title: "Pókember: Hazatérés", type: "", year: 2017, poster: "pokember4", rating: 3, file: "", url: "" },
            ],
            [
                { title: "A Vasember", type: "", year: 2008, poster: "avasember", rating: 3, file: "", url: "" },
                { title: "Vasember 2", type: "", year: 2010, poster: "avasember2", rating: 4, file: "", url: "" },
                { title: "Vasember 3.", type: "", year: 2013, poster: "avasember3", rating: 3, file: "", url: "" },
            ],
            [
                { title: "Deadpool", type: "", year: 2016, poster: "deadpool", rating: 4, file: "", url: "" },
                { title: "Deadpool 2", type: "", year: 2018, poster: "deadpool2", rating: 4, file: "", url: "" },
                { title: "Deadpool & Rozsomák", type: "", year: 2024, poster: "deadpool3", rating: 3, file: "", url: "" },
            ],
            [
                { title: "Amerika Kapitány: Az első bosszúálló", type: "", year: 2011, poster: "amerikakapitany", rating: 4, file: "", url: "" },
                { title: "Az acélember", type: "", year: 2013, poster: "azacelember", rating: 4, file: "", url: "" },
                { title: "Joker", type: "", year: 2019, poster: "joker", rating: 4, file: "", url: "" },
                { title: "A Fantasztikus Négyes és az Ezüst Utazó", type: "", year: 2007, poster: "fantasztikusnegyesesazezustutazo", rating: 3, file: "", url: "" },
                { title: "Bosszúállók: Ultron kora", type: "", year: 2015, poster: "bosszuallok", rating: 3, file: "", url: "" },
                { title: "The Punisher: Az utolsó célpont", type: "", year: 2026, poster: "amegtorlo", rating: 2, file: "", url: "" },
            ]
        ]
    },
    {
        title: "Horror Filmek",
        Count: true,
        rows: [
            [
                { title: "A kör", type: "", year: 2002, poster: "akor", rating: 4, file: "", url: "" },
                { title: "A kör 2", type: "", year: 2005, poster: "akor2", rating: 4, file: "", url: "" },
                { title: "Körök", type: "", year: 2017, poster: "korok", rating: 4, file: "", url: "" },
                { title: "Halálos kitérő 5", type: "", year: 2012, poster: "halaloskitero", rating: 4, file: "", url: "" },
                { title: "Sziklák szeme", type: "", year: 2006, poster: "sziklakszeme", rating: 3, file: "", url: "" },
                { title: "Démonok között", type: "", year: 2013, poster: "demonokkozott", rating: 3, file: "", url: "" },
                { title: "Aki bújt", type: "", year: 2019, poster: "akibujt", rating: 4, file: "", url: "" },
                { title: "Kedvencek temetője", type: "", year: 1989, poster: "kedvencektemetoje", rating: 3, file: "", url: "" },
                { title: "Arachnophobia - Pókiszony", type: "", year: 1990, poster: "pokviszony", rating: 3, file: "", url: "" },
                { title: "Péntek 13. - VIII. rész: Borzalom New Yorkban", type: "", year: 1989, poster: "pentek13", rating: 3, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Zombis Filmek",
        Count: true,
        rows: [
            [
                { title: "Kiéhezettek", type: "", year: 2016, poster: "kiehezettek", rating: 5, file: "", url: "" },
                { title: "Holtak hajnala", type: "", year: 2004, poster: "holtakhajnala", rating: 4, file: "", url: "" },
                { title: "Náci zombik", type: "", year: 2009, poster: "nacizombik", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Dínó Világ",
        Count: true,
        rows: [
            [
                { title: "Jurassic Park", type: "", year: 1993, poster: "jurapark", rating: 0, file: "", url: "" },
                { title: "Az elveszett világ: Jurassic Park", type: "", year: 1997, poster: "jurapark2", rating: 0, file: "", url: "" },
                { title: "Jurassic Park 3", type: "", year: 2025, poster: "jurapark3", rating: 0, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Kedvenc 3D Filmek",
        Count: true,
        type: "3d-movie",
        rows: [
            [
                { title: "Hotel Transylvania - Ahol a szörnyek lazulnak", type: "3d-movie", year: 2012, poster: "hoteltransilvania", rating: 5, file: "", url: "" },
                { title: "Hotel Transylvania 2: Ahol még mindig szörnyen jó", type: "3d-movie", year: 2015, poster: "hoteltransilvania2", rating: 5, file: "", url: "" },
                { title: "Hotel Transylvania 3 - Szörnyen rémes vakáció", type: "3d-movie", year: 2018, poster: "hoteltransilvania3", rating: 4, file: "", url: "" },
                { title: "Hotel Transylvania - Transzformánia", type: "3d-movie", year: 2022, poster: "hoteltransilvania4", rating: 4, file: "", url: "" },
                { title: "L’ecsó", type: "3d-movie", year: 2007, poster: "lecso", rating: 4, file: "", url: "" },
                { title: "Nagyon vadon", type: "3d-movie", year: 2006, poster: "nagyonvadon", rating: 4, file: "", url: "" },
                { title: "Nagyon vadon 2", type: "3d-movie", year: 2008, poster: "nagyonvadon2", rating: 4, file: "", url: "" },
                { title: "Nagyon vadon 3", type: "3d-movie", year: 2010, poster: "nagyonvadon3", rating: 4, file: "", url: "" },
                { title: "Madagaszkár", type: "3d-movie", year: 2005, poster: "madagaszkar", rating: 4, file: "", url: "" },
                { title: "Madagaszkár 2", type: "3d-movie", year: 2008, poster: "madagaszkar2", rating: 4, file: "", url: "" },
                { title: "Madagaszkár 3", type: "3d-movie", year: 2012, poster: "madagaszkar3", rating: 4, file: "", url: "" },
                { title: "Csizmás, a kandúr", type: "3d-movie", year: 2011, poster: "csizmasakandur", rating: 4, file: "", url: "" },
                { title: "Csizmás, a kandúr: A három sátánfajzat", type: "3d-movie", year: 2012, poster: "csizmasakandur2", rating: 4, file: "", url: "" },
                { title: "Csizmás, a kandúr: Az utolsó kívánság", type: "3d-movie", year: 2022, poster: "csizmasakandur3", rating: 4, file: "", url: "" },
                { title: "Shrek", type: "3d-movie", year: 2001, poster: "shrek", rating: 4, file: "", url: "" },
                { title: "Shrek 2", type: "3d-movie", year: 2004, poster: "shrek2", rating: 4, file: "", url: "" },
                { title: "Szörny Rt", type: "3d-movie", year: 2001, poster: "szornyrt", rating: 4, file: "", url: "" },
                { title: "Gru", type: "3d-movie", year: 2010, poster: "gru", rating: 4, file: "", url: "" },
                { title: "Gru 2", type: "3d-movie", year: 2013, poster: "gru2", rating: 4, file: "", url: "" },
                { title: "Hős6os", type: "3d-movie", year: 2014, poster: "hos6os", rating: 4, file: "", url: "" },
                { title: "Kung Fu Panda", type: "3d-movie", year: 2008, poster: "kungfupanda", rating: 4, file: "", url: "" },
                { title: "Kung Fu Panda 2", type: "3d-movie", year: 2011, poster: "kungfupanda2", rating: 4, file: "", url: "" },
                { title: "Kung Fu Panda 3", type: "3d-movie", year: 2016, poster: "kungfupanda3", rating: 3, file: "", url: "" },
                { title: "DC Szuperállatok ligája", type: "3d-movie", year: 2022, poster: "dcszuperallatokligaja", rating: 3, file: "", url: "" },
                { title: "WALL·E", type: "3d-movie", year: 2008, poster: "wall-e", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Kedvenc 3D Sorozatok",
        Count: true,
        type: "3d-series",
        rows: [
            [
                { title: "Mása és a medve", type: "3d-series", year: 2009, poster: "mashaesamedve", rating: 3, file: "", url: "" },
                { title: "Tini Nindzsa Teknőcök", type: "3d-series", year: 2012, poster: "tininindzsateknocok", rating: 4, file: "", url: "" },
                { title: "Lego Ninjago: A Spinjitzu mesterei", type: "3d-series", year: 2011, poster: "legoninjago", rating: 3, file: "", url: "" },
            ]
        ]
    },
    {
        title: "Kedvenc Rajzolt Sorozatok",
        Count: true,
        type: "animated-series",
        rows: [
            [
                { title: "Tini titánok, harcra fel!", type: "animated-series", year: 2013, poster: "tinititanok", rating: 4, file: "", url: "" },
                { title: "A kertvárosi gettó", type: "animated-series", year: 2005, poster: "kertvarosigetto", rating: 5, file: "", url: "" },
                { title: "Brickleberry", type: "animated-series", year: 2012, poster: "brickleberry", rating: 4, file: "", url: "" },
                { title: "Firka Villa", type: "animated-series", year: 2004, poster: "firkavilla", rating: 4, file: "", url: "" },
                { title: "Oggy és a svábbogarak", type: "animated-series", year: 1998, poster: "oggy", rating: 4, file: "", url: "" },
                { title: "No, megállj csak!", type: "animated-series", year: 1969, poster: "nupagadi", rating: 5, file: "", url: "" },
                { title: "SpongyaBob Kockanadrág", type: "animated-series", year: 1999, poster: "spongya", rating: 4, file: "", url: "" },
                { title: "Tom és Jerry", type: "animated-series", year: 1965, poster: "tomesjerry", rating: 4, file: "", url: "" },
            ],
        ],
    },
    {
        title: "Szemetek",
        Count: true,
        rows: [
            [
                { title: "Szomorúság", type: "", year: 2021, poster: "szomorusag", rating: 1, file: "", url: "" },
                { title: "Hibrid", type: "", year: 2009, poster: "hibrid", rating: 1, file: "", url: "" },
                { title: "Agyar", type: "", year: 2014, poster: "agyar", rating: 1, file: "", url: "" },
                { title: "Sinister", type: "", year: 2012, poster: "sinister", rating: 1, file: "", url: "" },
                { title: "Poltergeist - Kopogó szellem", type: "", year: 2015, poster: "poltergeist", rating: 1, file: "", url: "" },
                { title: "A.I. Alice", type: "", year: 2024, poster: "aialice", rating: 1, file: "", url: "" },
                { title: "Megan Is Missing", type: "", year: 2011, poster: "meganismissing", rating: 1, file: "", url: "" },
                { title: "Harry Potter és a bölcsek köve", type: "", year: 2001, poster: "potter", rating: 1, file: "", url: "" },
                { title: "Harry Potter és a Titkok Kamrája", type: "", year: 2002, poster: "potter2", rating: 1, file: "", url: "" },
            ],
        ],
    },
];