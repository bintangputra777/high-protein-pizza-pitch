// Pitch the 1 kg High-Protein Pizza
// slug: u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
// Gate: 1-600 characters; judged on concrete protein math, selling the eating, practicality.
// Revised: added oven temperature and bake time for the practicality criterion, folded
// the topping list into one flowing sentence, and moved the protein total into a punchier
// closing clause ("nobody guesses the macros") so the pitch ends on the sell.
const PITCH = "Bake a kilo of pizza that eats like pizza and fuels like a protein shake. The crust does the heavy lifting: 250g bread flour plus 40g vital wheat gluten (62g protein) makes a chewy base that blisters and crackles. On top: 120g garlicky tomato passata, 220g low-moisture mozzarella (62g), 120g grilled chicken breast (37g), 40g turkey pepperoni for salty, crisped edges. Bake at 250°C for 10-12 minutes. The whole kilo lands near 175g of protein — about 22g a slice — and nobody at the table guesses the macros until you tell them.";
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(PITCH);
