// ============================================================
//   ZÁVĚREČNÁ KAPITOLA – TADY SI UPRAVUJ (jen texty v uvozovkách)
// ============================================================
// Fotky dej do složky "fotky" pod jmény osa1.jpg, osa2.jpg, ...
// Každá událost má: datum, nazev, popisek, fotku a TŘI důvody.
// Událost můžeš přidat nebo smazat (celý blok od { do },).
// Datum, které nevíš, nech prázdné: datum: ''
// Apostrof uvnitř textu napiš jako \'

const ZAVER_OSA = [
  { datum: '25. 8. 2026', nazev: 'Naše první zpráva', popisek: 'Tehdy jsem netušila, co všechno začíná.',
    fotka: 'fotky/osa1.jpg',
    duvody: [
      'Protože ses stal tak důležitou součástí mého života.',
      'Protože jsi právě takový, jaký jsi.',
      'Protože kdybych mohla vrátit čas, napsala bych ti znovu.'
    ] },
  { datum: '27. 8. 2026', nazev: 'Naše první setkání', popisek: 'Styděla jsem se a na konci ti podala ruku.',
    fotka: 'fotky/osa2.jpg',
    duvody: [
      'Protože ses mě snažil zapojit mezi ostatní.',
      'Protože si všímáš, jak mi zrovna je.',
      'Protože s tebou můžu být sama sebou.'
    ] },
  { datum: '7. 9. 2026', nazev: 'První kytička a objetí', popisek: 'Čekal jsi na mě před školou.',
    fotka: 'fotky/osa3.jpg',
    duvody: [
      'Protože miluju tvoje kytičky.',
      'Protože tvoje objetí je moje oblíbené místo.',
      'Protože mě držíš za ruku.'
    ] },
  { datum: '16. 9. 2026', nazev: 'Naše první pusa', popisek: 'Naše přání v 19:19.',
    fotka: 'fotky/osa4.jpg',
    duvody: [
      'Protože mi dáváš pusinky.',
      'Protože mě hladíš.',
      'Protože to bylo nejkrásnější – byl jsi to ty.'
    ] },
  { datum: '24. 10. 2026', nazev: 'Náš Halloween', popisek: 'Náš první společný Halloween.',
    fotka: 'fotky/osa5.jpg',
    duvody: [
      'Protože mi říkáš hezké věci.',
      'Protože mi dáváš tolik důvodů být šťastná.',
      'Protože můžu být právě tvoje holka.'
    ] },
  { datum: '1. 11. 2026', nazev: 'Naše první kino', popisek: 'Tma, plátno a ty vedle mě.',
    fotka: 'fotky/osa6.jpg',
    duvody: [
      'Protože mi chceš dělat radost.',
      'Protože miluju naše sleepcally, kino, sushi a procházky.',
      'Protože s tebou se můžu smát i úplným blbostem.'
    ] },
  { datum: '16. 11. 2026', nazev: 'Naše dva měsíce', popisek: 'Hra, která pro mě znamenala opravdu hodně.',
    fotka: 'fotky/osa7.jpg',
    duvody: [
      'Protože mi dáváš pocit, že na mně záleží.',
      'Protože s tebou rychle utíká i dlouhý den.',
      'Protože se s tebou těším na další měsíce.'
    ] },
  { datum: '25.–28. 12. 2026', nazev: 'Naše Vánoce', popisek: 'Tajně jsem tě pozorovala při rozbalování.',
    fotka: 'fotky/osa8.jpg',
    duvody: [
      'Protože se o mě staráš.',
      'Protože mi pomáháš s botami a navlékáš mi bundu nebo mikinu.',
      'Protože mi nosíš dobrůtky.'
    ] },
  { datum: '31. 12. 2026', nazev: 'Náš první Silvestr', popisek: 'A tohle je teprve začátek.',
    fotka: 'fotky/osa9.jpg',
    duvody: [
      'Protože ti to vždycky hrozně sluší, fešáku.',
      'Protože se těším na všechno, co nás ještě čeká.',
      'Protože jsi moje všechno.'
    ] }
];

const ZAVER_NAPIS = 'Já a ty proti celému vesmíru.';
const ZAVER_PODNAPIS = 'I když zrovna nejsme u sebe, pořád tě nosím v srdíčku. ❤️';

// Dopis v truhle se bere z proměnné DOPIS v souboru script.js (upravuj ho tam).
