// TADY SI UPRAVUJ TEXTY A ČASY (měň jen to, co je v uvozovkách)
const TEXTY = {
  nazev:    "Naše silvestrovská mise",
  podnazev: "než odbije půlnoc",
  uvod:     "Josífku, dnes večer máme tajnou misi. Každá hodina ti odemkne úkol, naši fotku a kousek mého srdce.",
  tlacitko: "Začít naši misi",
  predStartem: "Vydrž, lásko. Mise začíná 31. 12. ve 12:00.",
  poStartu:    "Mise běží! První úkol už brzy přibude.",
  odpocet:  "Do našeho nového roku zbývá",
  novyRok:  "Šťastný nový rok, lásko! Miluju tě."
};
// rok, měsíc (0 = leden, 11 = prosinec), den, hodina, minuta
const START = new Date(2026, 11, 31, 12, 0);
const END   = new Date(2027, 0, 1, 0, 0);
