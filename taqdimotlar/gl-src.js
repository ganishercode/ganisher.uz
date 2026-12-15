/* Avstraliya taqdimoti: raqam manbalari va atamalar lug'ati.
   [data-s] — raqam: bosilganda qiymat, manba va havola chiqadi.
   [data-t] — atama: bosilganda maʼnosi va rasmiy sayt havolasi chiqadi. */
(() => {
  const WB = (code, loc = 'AU') => `https://data.worldbank.org/indicator/${code}?locations=${loc}`;
  const WBS = code => `Jahon banki — World Development Indicators (WDI), koʻrsatkich ${code}; maʼlumotlar bazasi 11.11.2026 da yangilangan.`;
  const TRE = 'https://ministers.treasury.gov.au/ministers/jim-chalmers-2022/media-releases/';
  const ABS24 = 'https://www.abs.gov.au/statistics/economy/international-trade/international-trade-supplementary-information-calendar-year/2024';
  const HDR = 'https://hdr.undp.org/data-center/specific-country-data#/countries/AUS';

  /* ---------- raqamlar manbalari ---------- */
  const S = {
    area: { t: 'Avstraliya maydoni', v: '7 688 287 km² · dunyoda 6-oʻrin',
      s: 'Geoscience Australia — «How large is Australia? Areas of states, territories and deserts».',
      n: 'Maydon boʻyicha oʻrin Jahon banki maʼlumotidan (AG.SRF.TOTL.K2, 2022): 1. Rossiya, 2. Kanada, 3. AQSH, 4. Xitoy, 5. Braziliya, 6. Avstraliya.',
      u: [['Geoscience Australia', 'https://www.ga.gov.au/scientific-topics/national-location-information/geography/areas-of-australia'], ['Jahon banki: maydon', WB('AG.SRF.TOTL.K2')]] },
    pop: { t: 'Avstraliya aholisi, 2024', v: '27 190 000 kishi (≈ 27,2 mln)', s: WBS('SP.POP.TOTL'), u: [['Jahon banki: aholi', WB('SP.POP.TOTL')]] },
    states: { t: 'Davlat tuzilishi', v: '6 shtat + 2 ichki hudud',
      s: 'Geoscience Australia — shtatlar va hududlar maydoni jadvali.',
      n: 'Shtatlar: Yangi Janubiy Uels, Viktoriya, Kvinslend, Janubiy Avstraliya, Gʻarbiy Avstraliya, Tasmaniya. Ichki hududlar: Shimoliy hudud va Avstraliya poytaxt hududi (Kanberra).',
      u: [['Geoscience Australia', 'https://www.ga.gov.au/scientific-topics/national-location-information/geography/areas-of-australia']] },
    srv: { t: 'Xizmatlarning YaIMdagi ulushi', v: '66,1 % (2024)', s: WBS('NV.SRV.TOTL.ZS'), n: 'Xizmatlar qoʻshgan qiymati, YaIMga nisbatan foizda.', u: [['Jahon banki: xizmatlar ulushi', WB('NV.SRV.TOTL.ZS')]] },
    expmix: { t: 'Eksportning asosiy moddalari', v: 'Temir rudasi, koʻmir, tabiiy gaz, oltin, taʼlim xizmatlari, turizm',
      s: 'DFAT — «Australia’s goods and services by top 25 exports, 2024» (kalendar yili).',
      u: [['DFAT: top 25 eksport, 2024', 'https://www.dfat.gov.au/sites/default/files/australias-goods-and-services-by-top-25-exports-2024.pdf.pdf']] },
    gdp24: { t: 'Avstraliya nominal YaIMi, 2024', v: '1 757,0 mlrd AQSH $ (≈ 1,76 trln)', s: WBS('NY.GDP.MKTP.CD'), n: '2020-yilda: 1 333,3 mlrd $ → 4 yilda +31,8 %.', u: [['Jahon banki: YaIM', WB('NY.GDP.MKTP.CD')]] },
    gdppc: { t: 'Aholi jon boshiga YaIM — Avstraliya', v: '2024: 64 610 $ · 2020: 51 983 $ (+24,3 %)', s: WBS('NY.GDP.PCAP.CD'), n: 'Joriy AQSH dollarida.', u: [['Jahon banki: jon boshiga YaIM', WB('NY.GDP.PCAP.CD')]] },
    uzpc: { t: 'Aholi jon boshiga YaIM — Oʻzbekiston', v: '2024: 3 337 $ · 2020: 2 088 $ (+59,8 %)', s: WBS('NY.GDP.PCAP.CD'), n: 'Joriy AQSH dollarida.', u: [['Jahon banki: Oʻzbekiston', WB('NY.GDP.PCAP.CD', 'UZ')]] },
    ratio19: { t: 'Jon boshiga YaIM farqi, 2024', v: '64 610 $ ÷ 3 337 $ = 19,4 baravar', s: WBS('NY.GDP.PCAP.CD'), u: [['Jahon banki: AU va UZ', WB('NY.GDP.PCAP.CD', 'AU-UZ')]] },
    infl: { t: 'Inflyatsiya (isteʼmol narxlari, CPI)', v: '2022: 6,6 % · 2023: 5,6 % · 2024: 3,2 %', s: WBS('FP.CPI.TOTL.ZG'), n: 'Yillik oʻrtacha narx oʻsishi.', u: [['Jahon banki: inflyatsiya', WB('FP.CPI.TOTL.ZG')]] },
    unemp: { t: 'Ishsizlik darajasi', v: '2020: 6,4 % → 2022: 3,7 % → 2023: 3,7 % → 2024: 3,9 %', s: WBS('SL.UEM.TOTL.ZS'),
      n: 'XMT (ILO) modeli boʻyicha baho. 2022–2023-yillardagi 3,7 % — bu seriyada (1991-yildan) eng past qiymat.', u: [['Jahon banki: ishsizlik', WB('SL.UEM.TOTL.ZS')]] },
    rba: { t: 'Zaxira banki asosiy stavkasi (cash rate)', v: '0,10 % (2020-yil noyabr) → 4,35 % (2023-yil 7-noyabr)',
      s: 'Reserve Bank of Australia — Cash Rate Target tarixi.', n: '2022-yil maydan 2023-yil noyabrgacha stavka 13 marta oshirildi.', u: [['RBA: cash rate', 'https://www.rba.gov.au/statistics/cash-rate/']] },
    sp: { t: 'S&P Global — Avstraliya reytingi', v: 'AAA, prognoz «barqaror»', s: 'Avstraliya Gʻaznachiligi bayonoti, 06.08.2026.', u: [['Gʻaznachilik: S&P', TRE + 'sp-global-reaffirms-aaa-credit-rating']] },
    moodys: { t: 'Moodyʼs — Avstraliya reytingi', v: 'Aaa, prognoz «barqaror»', s: 'Avstraliya Gʻaznachiligi bayonoti, 18.08.2026.', u: [['Gʻaznachilik: Moodyʼs', TRE + 'moodys-reaffirms-aaa-credit-rating']] },
    fitch: { t: 'Fitch — Avstraliya reytingi', v: 'AAA, prognoz «barqaror»', s: 'Avstraliya Gʻaznachiligi bayonoti, 09.10.2026.', u: [['Gʻaznachilik: Fitch', TRE + 'another-ratings-agency-affirms-australias-aaa-credit']] },
    china: { t: 'Xitoy bilan savdo, 2024', v: 'Eksport 196,0 + import 115,6 = 311,6 mlrd AUD; eksportning 30,4 %',
      s: 'ABS — International Trade: Supplementary Information, Calendar Year, 2024 (tovar va xizmatlar). DFAT ham «qariyb 312 mlrd $» deb beradi.',
      u: [['ABS, 2024', ABS24], ['DFAT: Xitoy', 'https://www.dfat.gov.au/geo/china/china-country-brief']] },
    usa: { t: 'AQSH bilan savdo, 2024', v: 'Eksport 40,1 + import 93,2 = 133,3 mlrd AUD', s: 'ABS — International Trade: Supplementary Information, Calendar Year, 2024.', u: [['ABS, 2024', ABS24]] },
    japan: { t: 'Yaponiya bilan savdo, 2024', v: 'Eksport 75,6 + import 32,2 = 107,8 mlrd AUD', s: 'ABS — International Trade: Supplementary Information, Calendar Year, 2024.', u: [['ABS, 2024', ABS24]] },
    fdi: { t: 'Toʻgʻridan-toʻgʻri xorijiy investitsiya (sof kirim)', v: '2024: 54,0 mlrd $ · 2020: 18,0 mlrd $ (3,0 baravar)', s: WBS('BX.KLT.DINV.CD.WD'), u: [['Jahon banki: TXI', WB('BX.KLT.DINV.CD.WD')]] },
    mcap: { t: 'Fond bozori kapitallashuvi, 2024', v: 'YaIMning 98,9 %', s: WBS('CM.MKT.LCAP.GD.ZS'), u: [['Jahon banki: kapitallashuv', WB('CM.MKT.LCAP.GD.ZS')]] },
    fx: { t: 'Rasmiy valyuta kursi', v: '1 AQSH $ = 1,515 AUD (2024 oʻrtacha) · 2021: 1,331', s: WBS('PA.NUS.FCRF'), u: [['Jahon banki: kurs', WB('PA.NUS.FCRF')]] },
    res: { t: 'Xalqaro zaxiralar, 2024', v: '60,4 mlrd AQSH $ (oltin bilan)', s: WBS('FI.RES.TOTL.CD'), u: [['Jahon banki: zaxiralar', WB('FI.RES.TOTL.CD')]] },
    hdi: { t: 'Inson taraqqiyoti indeksi — Avstraliya', v: '0,958 · 193 davlat ichida 7-oʻrin',
      s: 'UNDP — Human Development Report 2025 (2023-yil maʼlumoti).', n: 'Yangi nashr: HDR 2026 (02.12.2026) — 0,961, 8-oʻrin (2025-yil maʼlumoti).',
      u: [['UNDP: Avstraliya', HDR], ['HDR 2025 jadvali (PDF)', 'https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Statistical_Annex_HDI_Table.pdf']] },
    hdiuz: { t: 'Inson taraqqiyoti indeksi — Oʻzbekiston', v: '0,740 · 193 davlat ichida 107-oʻrin («yuqori» toifa)', s: 'UNDP — Human Development Report 2025.',
      u: [['kun.uz, 15.05.2025', 'https://kun.uz/en/news/2025/05/15/uzbekistan-ranks-107th-in-human-development-index'], ['HDR 2025 jadvali (PDF)', 'https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Statistical_Annex_HDI_Table.pdf']] },
    gci: { t: 'Global raqobatbardoshlik indeksi', v: '16-oʻrin (141 iqtisodiyot) · 78,7 ball', s: 'WEF — The Global Competitiveness Report 2019 (oxirgi nashr).', n: '2018-yilda 14-oʻrin edi.', u: [['WEF GCR 2019 (PDF)', 'https://www3.weforum.org/docs/WEF_TheGlobalCompetitivenessReport2019.pdf']] },
    db: { t: 'Biznes yuritish qulayligi (Doing Business)', v: '14-oʻrin (190 davlat) · 81,2 ball', s: 'Jahon banki — Doing Business 2020, Economy Profile: Australia (oxirgi nashr).', u: [['Doing Business 2020: Avstraliya (PDF)', 'https://www.worldbank.org/content/dam/doingBusiness/country/a/australia/AUS.pdf']] },
    epi: { t: 'Ekologik samaradorlik indeksi (EPI)', v: '23-oʻrin (180 davlat) · 63,1 ball', s: 'Yale & Columbia — Environmental Performance Index 2024.', u: [['Yale EPI 2024: Avstraliya', 'https://epi.yale.edu/country/2024/AUS']] },
    net: { t: 'Internet foydalanuvchilari, 2024', v: 'Aholining 96,1 % i · Oʻzbekiston: 89,5 %', s: WBS('IT.NET.USER.ZS'), u: [['Jahon banki: internet', WB('IT.NET.USER.ZS', 'AU-UZ')]] },
    gini: { t: 'Gini koeffitsienti', v: '33,8 (2020, oxirgi maʼlumot)', s: WBS('SI.POV.GINI'), u: [['Jahon banki: Gini', WB('SI.POV.GINI')]] },
    exp165: { t: 'Eksport hajmi farqi, 2024', v: '432,6 ÷ 26,2 mlrd $ = 16,5 baravar', s: WBS('NE.EXP.GNFS.CD'), n: 'Tovar va xizmatlar eksporti, joriy AQSH $.', u: [['Jahon banki: AU va UZ', WB('NE.EXP.GNFS.CD', 'AU-UZ')]] },
    uzinfl: { t: 'Oʻzbekistonda inflyatsiya, 2024', v: '9,8 % (dekabr/dekabr)', s: 'Prezident huzuridagi Statistika agentligi — 2024-yil yanvar–dekabr tahlili.', n: 'Jahon banki (yillik oʻrtacha) boʻyicha: 9,6 %.',
      u: [['stat.uz (PDF)', 'https://stat.uz/img/talil-2024-jil-yanvar-dekabr-english-_p25689.pdf'], ['gazeta.uz, 03.01.2025', 'https://gazeta.uz/en/2025/01/03/inflation']] },
    /* grafiklar: qiymatlar jadvali CHARTS dan olinadi */
    'ch-gdp': { t: 'Avstraliya nominal YaIMi, mlrd AQSH $', c: 'gdp', s: WBS('NY.GDP.MKTP.CD'), u: [['Jahon banki: YaIM', WB('NY.GDP.MKTP.CD')]] },
    'ch-growth': { t: 'Avstraliya YaIMining real oʻsishi, %', c: 'growth', s: WBS('NY.GDP.MKTP.KD.ZG'), u: [['Jahon banki: real oʻsish', WB('NY.GDP.MKTP.KD.ZG')]] },
    'ch-iu': { t: 'Inflyatsiya va ishsizlik, %', c: 'inflUnemp', s: WBS('FP.CPI.TOTL.ZG') + ' Ishsizlik: SL.UEM.TOTL.ZS (XMT modeli).', u: [['Inflyatsiya', WB('FP.CPI.TOTL.ZG')], ['Ishsizlik', WB('SL.UEM.TOTL.ZS')]] },
    'ch-debt': { t: 'Davlat yalpi qarzi, YaIMga %', c: 'debt', s: 'XVF — World Economic Outlook (2026-yil oktyabr), koʻrsatkich GGXWDG_NGDP.', u: [['XVF DataMapper: Avstraliya', 'https://www.imf.org/external/datamapper/GGXWDG_NGDP@WEO/AUS']] },
    'ch-trade': { t: 'Eksport va import, mlrd AQSH $', c: 'trade', s: WBS('NE.EXP.GNFS.CD') + ' Import: NE.IMP.GNFS.CD. Tovar va xizmatlar.', u: [['Eksport', WB('NE.EXP.GNFS.CD')], ['Import', WB('NE.IMP.GNFS.CD')]] },
    'ch-fdi': { t: 'TXI, sof kirim, mlrd AQSH $', c: 'fdi', s: WBS('BX.KLT.DINV.CD.WD'), u: [['Jahon banki: TXI', WB('BX.KLT.DINV.CD.WD')]] },
    'ch-pc': { t: 'Aholi jon boshiga YaIM, AQSH $', c: 'pc', s: WBS('NY.GDP.PCAP.CD'), u: [['Jahon banki: AU va UZ', WB('NY.GDP.PCAP.CD', 'AU-UZ')]] },
    'ch-gc': { t: 'YaIM real oʻsishi, %', c: 'growthCmp', s: WBS('NY.GDP.MKTP.KD.ZG'), u: [['Jahon banki: AU va UZ', WB('NY.GDP.MKTP.KD.ZG', 'AU-UZ')]] },
    'ch-ic': { t: 'Inflyatsiya (yillik oʻrtacha CPI), %', c: 'inflCmp', s: WBS('FP.CPI.TOTL.ZG'), u: [['Jahon banki: AU va UZ', WB('FP.CPI.TOTL.ZG', 'AU-UZ')]] },
    'ch-rows': { t: 'Avstraliya va Oʻzbekiston, 2024', c: 'cmpRows', s: 'Jahon banki WDI: NE.EXP.GNFS.CD, IT.NET.USER.ZS, SP.POP.TOTL; HDI — UNDP HDR 2025 (2023-yil maʼlumoti).',
      u: [['Eksport', WB('NE.EXP.GNFS.CD', 'AU-UZ')], ['Internet', WB('IT.NET.USER.ZS', 'AU-UZ')], ['Aholi', WB('SP.POP.TOTL', 'AU-UZ')], ['HDI', 'https://hdr.undp.org/data-center/human-development-index']] }
  };

  /* ---------- atamalar lug'ati ---------- */
  const T = {
    g20: { n: 'G20 — «Yigirmalik guruhi»', d: 'Dunyoning 19 ta yirik iqtisodiyoti, Yevropa Ittifoqi va Afrika Ittifoqini birlashtirgan forum. Aʼzolar jahon YaIMining qariyb 85 % ini va aholining uchdan ikki qismini beradi. Har yili sammit oʻtkazib, global iqtisodiy siyosatni muvofiqlashtiradi.', u: 'https://g20.org/', l: 'g20.org' },
    oecd: { n: 'OECD — Iqtisodiy hamkorlik va taraqqiyot tashkiloti', d: '1961-yilda tuzilgan, 38 ta rivojlangan davlatni birlashtiradi (shtab-kvartirasi Parijda). Aʼzolar iqtisodiy siyosatini taqqoslaydi, statistika va tavsiyalar beradi. Avstraliya 1971-yildan aʼzo.', u: 'https://www.oecd.org/en/countries/australia.html', l: 'oecd.org — Avstraliya' },
    yaim: { n: 'YaIM — yalpi ichki mahsulot (GDP)', d: 'Mamlakat hududida bir yilda ishlab chiqarilgan barcha tovar va xizmatlarning bozor qiymati. Nominal YaIM joriy narxlarda, real YaIM esa inflyatsiyadan tozalangan holda hisoblanadi.', u: WB('NY.GDP.MKTP.CD'), l: 'Jahon banki: taʼrif va maʼlumot' },
    real: { n: 'Real oʻsish', d: 'YaIMning doimiy narxlarda, yaʼni narxlar oʻzgarishini chiqarib tashlagan holdagi oʻsishi. Iqtisodiyot haqiqatda qancha koʻp mahsulot yaratganini koʻrsatadi.', u: WB('NY.GDP.MKTP.KD.ZG'), l: 'Jahon banki: taʼrif' },
    ochiq: { n: 'Ochiq bozor iqtisodiyoti', d: 'Narxlar asosan talab va taklif orqali shakllanadigan, tashqi savdo va kapital harakatiga ochiq iqtisodiyot. Avstraliyada tovar va xizmatlar eksporti hamda importi YaIMning katta qismini tashkil etadi.', u: 'https://www.oecd.org/en/publications/oecd-economic-surveys-australia_19990189.html', l: 'OECD: Avstraliya iqtisodiy sharhlari' },
    monarx: { n: 'Parlamentar (konstitutsiyaviy) monarxiya', d: 'Davlat boshligʻi — monarx (hozir qirol Charlz III), lekin uning vakolati konstitutsiya bilan cheklangan. Haqiqiy hokimiyat parlament va parlament koʻpchiligi tuzgan hukumatda.', u: 'https://peo.gov.au/', l: 'Avstraliya parlamenti taʼlim boʻlimi' },
    gg: { n: 'General-gubernator', d: 'Monarxning Avstraliyadagi vakili. Qonunlarni imzolaydi, parlamentni chaqiradi va tarqatadi, lekin odatda hukumat maslahati bilan ish koʻradi.', u: 'https://www.gg.gov.au/', l: 'gg.gov.au' },
    pm: { n: 'Bosh vazir', d: 'Hukumat rahbari: Vakillar palatasida koʻpchilikka ega partiya yetakchisi. Amaldagi ijro hokimiyati uning qoʻlida.', u: 'https://www.pm.gov.au/', l: 'pm.gov.au' },
    fed: { n: 'Federatsiya', d: 'Hokimiyat markaz (federal hukumat) va hududlar (shtatlar) oʻrtasida konstitutsiya boʻyicha taqsimlangan davlat tuzilishi. Avstraliya Federatsiyasi 1901-yil 1-yanvarda tuzilgan: 6 shtat oʻz parlamenti va hukumatiga ega, 2 ichki hudud esa federal qonun asosida oʻzini boshqaradi.', u: 'https://peo.gov.au/', l: 'Avstraliya parlamenti taʼlim boʻlimi' },
    aud: { n: 'AUD — Avstraliya dollari', d: 'Avstraliyaning milliy valyutasi, 1966-yildan muomalada (funt oʻrniga). 1 dollar = 100 sent. Banknotlarni Zaxira banki chiqaradi; AUD jahon valyuta bozorida eng koʻp savdo qilinadigan valyutalardan biri.', u: 'https://banknotes.rba.gov.au/', l: 'RBA: banknotlar' },
    infl: { n: 'Inflyatsiya (CPI)', d: 'Isteʼmol narxlari umumiy darajasining oʻsishi. Isteʼmol narxlari indeksi (CPI) bilan oʻlchanadi: odatdagi «isteʼmol savati» bir yilda necha foizga qimmatlashgani.', u: 'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia', l: 'ABS: Australia CPI' },
    ishsiz: { n: 'Ishsizlik darajasi (XMT modeli)', d: 'Ish qidirayotgan, lekin ishi yoʻq odamlarning ishchi kuchidagi ulushi. «XMT modeli» — Xalqaro mehnat tashkiloti (ILO) yagona usulda baholagan, davlatlarni taqqoslash mumkin boʻlgan koʻrsatkich.', u: 'https://ilostat.ilo.org/', l: 'ILOSTAT' },
    rba: { n: 'Zaxira banki (RBA)', d: 'Reserve Bank of Australia — Avstraliyaning markaziy banki. Asosiy stavka (cash rate)ni belgilab, inflyatsiyani 2–3 % oraligʻida ushlab turishga harakat qiladi.', u: 'https://www.rba.gov.au/', l: 'rba.gov.au' },
    qarz: { n: 'Davlat yalpi qarzi', d: 'Barcha darajadagi hukumat (federal, shtat, mahalliy) qarzlarining YaIMga nisbati. XVF World Economic Outlook bazasidagi GGXWDG_NGDP koʻrsatkichi.', u: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP@WEO/AUS', l: 'XVF DataMapper' },
    aaa: { n: 'AAA kredit reytingi', d: 'Reyting agentliklari davlatga beradigan eng yuqori baho: qarzni toʻlay olmaslik xavfi juda past. S&P va Fitch «AAA», Moodyʼs esa «Aaa» deb yozadi. Uchala agentlikdan ham AAA olgan davlatlar 10 tadan kam.', u: TRE + 'sp-global-reaffirms-aaa-credit-rating', l: 'Gʻaznachilik bayonoti, 2026' },
    savdo: { n: 'Savdo balansi (profitsit)', d: 'Eksport bilan import oʻrtasidagi farq. Eksport koʻp boʻlsa — profitsit (ijobiy saldo), kam boʻlsa — defitsit. Avstraliya 2020–2024-yillarda har yili profitsitda boʻldi.', u: 'https://www.abs.gov.au/statistics/economy/international-trade', l: 'ABS: xalqaro savdo' },
    txi: { n: 'TXI — toʻgʻridan-toʻgʻri xorijiy investitsiya (FDI)', d: 'Xorijlik investorning korxonaga kamida 10 % ulush bilan, uzoq muddatli boshqaruv maqsadida kiritgan sarmoyasi. Slaydda — mamlakatga sof kirim (kirim minus chiqim).', u: WB('BX.KLT.DINV.CD.WD'), l: 'Jahon banki: taʼrif' },
    kap: { n: 'Fond bozori kapitallashuvi', d: 'Birjada savdo qilinadigan barcha kompaniyalar aksiyalarining umumiy bozor qiymati. Uning YaIMga nisbati moliya bozori qanchalik rivojlanganini koʻrsatadi. Avstraliyaning asosiy birjasi — ASX.', u: 'https://www.asx.com.au/', l: 'ASX — Avstraliya fond birjasi' },
    zaxira: { n: 'Xalqaro zaxiralar', d: 'Markaziy bankdagi xorijiy valyuta, oltin, XVFdagi SDR va zaxira pozitsiyasi. Valyuta bozorini barqarorlashtirish va tashqi toʻlovlar uchun «xavfsizlik yostigʻi».', u: WB('FI.RES.TOTL.CD'), l: 'Jahon banki: taʼrif' },
    suzuvchi: { n: 'Erkin suzuvchi valyuta', d: 'Kursi markaziy bank tomonidan qatʼiy belgilanmaydi, bozorda talab va taklif asosida shakllanadi. Avstraliya dollari 1983-yil dekabrdan erkin suzadi.', u: 'https://www.rba.gov.au/statistics/frequency/exchange-rates.html', l: 'RBA: valyuta kurslari' },
    hdi: { n: 'HDI — Inson taraqqiyoti indeksi', d: 'BMT Taraqqiyot dasturi (UNDP) hisoblaydi: umr koʻrish davomiyligi, taʼlim (oʻqish yillari) va aholi jon boshiga daromadni 0 dan 1 gacha bitta ballga jamlaydi. 0,800 dan yuqori — «juda yuqori» toifa.', u: 'https://hdr.undp.org/data-center/human-development-index', l: 'hdr.undp.org' },
    gci: { n: 'Global raqobatbardoshlik indeksi (GCI)', d: 'Jahon iqtisodiy forumi (WEF) hisoblagan: institutlar, infratuzilma, makroiqtisodiy barqarorlik, koʻnikmalar, bozorlar va innovatsiyalar boʻyicha 12 ustun va 103 koʻrsatkich, 0–100 ball. 2019-yildan keyin nashr etilmagan.', u: 'https://www.weforum.org/publications/the-global-competitiveness-report-2019/', l: 'weforum.org' },
    db: { n: 'Doing Business — biznes yuritish qulayligi', d: 'Jahon banki reytingi: korxona ochish, qurilishga ruxsat, kredit olish, soliq toʻlash va boshqa 10 yoʻnalishda biznes yuritish qanchalik osonligini baholagan. 2021-yilda toʻxtatilgan; oʻrniga «B-READY» loyihasi boshlangan.', u: 'https://www.worldbank.org/en/businessready', l: 'Jahon banki: B-READY' },
    epi: { n: 'EPI — Ekologik samaradorlik indeksi', d: 'Yel va Kolumbiya universitetlari hisoblaydi: 180 davlatni iqlim siyosati, havo sifati, biologik xilma-xillik, suv va chiqindilar boʻyicha 58 koʻrsatkich asosida baholaydi.', u: 'https://epi.yale.edu/', l: 'epi.yale.edu' },
    gini: { n: 'Gini koeffitsienti', d: 'Daromad tengsizligi oʻlchovi: 0 — hamma daromadi teng, 100 — barcha daromad bir kishida. 30–35 atrofi — oʻrtacha tengsizlik.', u: WB('SI.POV.GINI'), l: 'Jahon banki: taʼrif' }
  };

  /* ---------- oynacha ---------- */
  const css = document.createElement('style');
  css.textContent = `#sp{position:fixed;z-index:200;width:min(430px,calc(100vw - 24px));background:#fff;color:#111;border:1px solid #d9d9d6;border-radius:14px;
    box-shadow:0 22px 60px rgba(0,0,0,.25);padding:18px 20px 16px;font:400 clamp(14px,1vw,17px)/1.5 Inter,sans-serif;opacity:0;transform:translateY(8px) scale(.98);
    pointer-events:none;transition:opacity .18s,transform .18s;cursor:auto;user-select:text}
  #sp.on{opacity:1;transform:none;pointer-events:auto}
  #sp .lb{font:700 .72em Inter,sans-serif;letter-spacing:.16em;color:#D62839}
  #sp.t .lb{color:#2B50D8}
  #sp h4{margin:6px 34px 6px 0;font:400 1.55em/1.12 Anton,sans-serif}
  #sp .v{font-weight:700;font-size:1.08em;margin-bottom:6px}
  #sp p{margin:8px 0 0;color:#3d3d3a}
  #sp .nt{color:#6d6d6d;font-size:.92em}
  #sp table{border-collapse:collapse;margin:6px 0 2px;font-size:.92em;width:100%}
  #sp th,#sp td{padding:4px 6px;border-bottom:1px solid #ececea;text-align:right;white-space:nowrap}
  #sp th:first-child,#sp td:first-child{text-align:left}
  #sp th{font-weight:600;color:#6d6d6d}
  #sp .ls{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  #sp .ls a{display:inline-flex;align-items:center;gap:6px;background:#111;color:#fff;padding:7px 13px;border-radius:999px;text-decoration:none;font-weight:600;font-size:.88em}
  #sp.t .ls a{background:#2B50D8}
  #sp .ls a:hover{background:#D62839}
  #sp .x{position:absolute;right:10px;top:10px;width:30px;height:30px;border:0;border-radius:50%;background:#f1f1ee;font:400 20px/30px Inter,sans-serif;color:#555;cursor:pointer}
  #sp .x:hover{background:#111;color:#fff}`;
  document.head.append(css);
  const pop = document.createElement('div');
  pop.id = 'sp'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-live', 'polite');
  document.body.append(pop);

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const num = (v, d) => v.toLocaleString('ru-RU', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ /g, ' ');
  const decs = a => Math.max(...a.map(v => (String(v).split('.')[1] || '').length));
  function table(key) {
    const c = (window.CHARTS || {})[key]; if (!c) return '';
    if (c.cats) {
      return '<table><tr><th></th>' + c.cats.map(y => `<th>${y}</th>`).join('') + '</tr>' +
        c.series.map(s => { const d = decs(s.vals); return `<tr><td>${esc(s.name)}</td>` + s.vals.map(v => `<td>${num(v, d)}</td>`).join('') + '</tr>'; }).join('') + '</table>';
    }
    const two = c.rows[0].name.length > 4;
    return `<table><tr><th>${two ? '' : 'Yil'}</th><th>Avstraliya</th><th>Oʻzbekiston</th></tr>` +
      c.rows.map(r => { const d = r.dec == null ? 0 : r.dec; return `<tr><td>${esc(r.name)}</td><td>${num(r.a, d)}</td><td>${num(r.b, d)}</td></tr>`; }).join('') + '</table>';
  }
  const links = arr => '<div class="ls">' + arr.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('') + '</div>';

  let openEl = null;
  function show(el, x, y) {
    let h;
    if (el.dataset.t) {
      const o = T[el.dataset.t]; if (!o) return;
      pop.className = 't';
      h = `<div class="lb">ATAMA</div><h4>${esc(o.n)}</h4><p>${esc(o.d)}</p>${links([[o.l, o.u]])}`;
    } else {
      const o = S[el.dataset.s]; if (!o) return;
      pop.className = 's';
      h = `<div class="lb">MANBA</div><h4>${esc(o.t)}</h4>${o.v ? `<div class="v">${esc(o.v)}</div>` : ''}${o.c ? table(o.c) : ''}<p>${esc(o.s)}</p>${o.n ? `<p class="nt">${esc(o.n)}</p>` : ''}${links(o.u)}`;
    }
    pop.innerHTML = '<button class="x" type="button" aria-label="Yopish">×</button>' + h;
    const w = pop.offsetWidth, ph = pop.offsetHeight, m = 12;
    let left = Math.min(Math.max(m, x - w / 2), innerWidth - w - m);
    let top = y + 18; if (top + ph > innerHeight - m) top = Math.max(m, y - ph - 18);
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
    pop.classList.add('on'); openEl = el;
  }
  const hide = () => { pop.classList.remove('on'); openEl = null; };

  document.addEventListener('click', e => {
    if (pop.contains(e.target)) { if (e.target.closest('.x')) hide(); e.stopPropagation(); return; }
    const el = e.target.closest('.stage [data-s], .stage [data-t]');
    if (el) {
      e.stopPropagation(); e.preventDefault();
      if (openEl === el) { hide(); return; }
      let x = e.clientX, y = e.clientY;
      if (!x && !y) { const r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.bottom; }
      show(el, x, y); return;
    }
    if (pop.classList.contains('on') && !e.target.closest('a')) { e.stopPropagation(); e.preventDefault(); hide(); }
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && pop.classList.contains('on')) { e.stopPropagation(); hide(); } }, true);
  addEventListener('hashchange', hide);
  addEventListener('resize', () => {
    if (!pop.classList.contains('on')) return;
    const m = 12;
    pop.style.left = Math.max(m, Math.min(parseFloat(pop.style.left), innerWidth - pop.offsetWidth - m)) + 'px';
    pop.style.top = Math.max(m, Math.min(parseFloat(pop.style.top), innerHeight - pop.offsetHeight - m)) + 'px';
  });
  document.querySelectorAll('.stage [data-s]').forEach(el => { el.title = 'Bosing: manba'; });
  document.querySelectorAll('.stage [data-t]').forEach(el => { el.title = 'Bosing: maʼnosi'; });
})();
