// TADY SI UPRAVUJ TEXTY A ČASY (měň jen to, co je v uvozovkách)
const TEXTY = {
  nazev:    "Naše silvestrovská mise",
  podnazev: "než odbije půlnoc",
  uvod:     "Josífku, dnes večer máme tajnou misi. Každá hodina ti odemkne úkol, naši fotku a kousek mého srdce.",
  tlacitko: "Začít naši misi",
  predStartem: "Vydrž, lásko. Mise začíná 31. 12. ve 12:00.",
  poStartu:    "Mise běží! Otevři si mapu.",
  odpocet:  "Do našeho nového roku zbývá",
  novyRok:  "Šťastný nový rok, lásko! Miluju tě."
};
// rok, měsíc (0 = leden, 11 = prosinec), den, hodina, minuta
const START = new Date(2026, 11, 31, 12, 0);
const END   = new Date(2027, 0, 1, 0, 0);

// ---------- MISE ----------
const ZKOUSKA = false; // true = všechny mise jsou hned otevřené (na vyzkoušení), pak vrať false
// Fotky dej do složky "fotky" jako 1.jpg až 12.jpg. Psaníčka si přepiš po svém.
const PSANICKA = [
  "Tenhle rok chci zakončit právě s tebou.",
  "Zapaluješ ve mně světlo, i když je venku tma.",
  "Moje srdce si chytil už dávno.",
  "Ať nám osud nalije hodně společných dní.",
  "Jedno slovo, které mi připomíná tebe.",
  "Moje největší štěstí jsi ty.",
  "S tebou mám ohňostroj i v obyčejný den.",
  "Na nás! Ať nám to spolu pořád bublá.",
  "Pamatuju si s tebou i maličkosti.",
  "Tvoje přání chci plnit s tebou.",
  "I hvězdy vědí, že k sobě patříme.",
  "Poslední pusa roku i první toho dalšího je tvoje."
];
