// TADY SI UPRAVUJ TEXTY A ČASY (měň jen to, co je v uvozovkách)
const TEXTY = {
  nazev:    "Naše silvestrovská mise",
  podnazev: "než odbije půlnoc",
  uvod:     "Josífku, každá hodina pro tebe schovává úkol, fotku a kousek mého srdce.",
  tlacitko: "Začít naši noc",
  predStartem: "Ještě chviličku. První hodina se otevře 31. 12. ve 12:00.",
  poStartu:    "První úkol už brzy přibude.",
  odpocet:  "Do nového roku zbývá",
  novyRok:  "Šťastný nový rok, lásko!"
};
// rok, měsíc (0 = leden, 11 = prosinec), den, hodina, minuta
const START = new Date(2026, 11, 31, 12, 0);
const END   = new Date(2027, 0, 1, 0, 0);
