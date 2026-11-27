/* Ljudbyggaren – ordbank. Varje ord har sina bokstäver och två lockbeten:
   bokstäver som låter eller ser ut som en av ordets bokstäver (b/d, m/n, u/n, a/å, e/ä). */
window.ORD = {
  NIVA_TAL: {
    1: "Nivå 1. Korta ord.",
    2: "Nivå 2. Fyra ljud.",
    3: "Nivå 3. Två stavelser."
  },
  NIVA: {
    1: [
      { ord: "sol", extra: ["b", "u"] },
      { ord: "bil", extra: ["d", "e"] },
      { ord: "mat", extra: ["n", "å"] },
      { ord: "fot", extra: ["v", "u"] },
      { ord: "ros", extra: ["z", "e"] }
    ],
    2: [
      { ord: "fisk", extra: ["v", "e"] },
      { ord: "blom", extra: ["p", "n"] },
      { ord: "sten", extra: ["d", "ä"] },
      { ord: "gris", extra: ["k", "z"] },
      { ord: "svan", extra: ["f", "m"] }
    ],
    3: [
      { ord: "kanin", extra: ["g", "e"] },
      { ord: "banan", extra: ["p", "m"] },
      { ord: "fågel", extra: ["v", "ä"] },
      { ord: "cykel", extra: ["s", "b"] },
      { ord: "docka", extra: ["t", "u"] }
    ]
  }
};
