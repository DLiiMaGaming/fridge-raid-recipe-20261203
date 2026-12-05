// Fridge-Raid Sunrise Skillet — make.fun entry (v2)
// A 10-minute, high-protein student breakfast from a basic fridge.
// Writes the full recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `FRIDGE-RAID SUNRISE SKILLET — 10 minutes, 1 pan, ~30 g protein

Ingredients (1 serving):
- 2 eggs
- 40 g rolled oats
- 100 g Greek yogurt, plus 1 tbsp to serve
- 1/2 cup frozen peas and corn
- 1 slice bread, torn into crumbs
- 1 tbsp oil, 1/2 tsp paprika, 1/4 tsp garlic powder, 1/4 tsp salt, 1/8 tsp black pepper

Steps:
1. Beat the eggs with the yogurt, oats, paprika, garlic powder, salt and pepper; rest 1 minute so the oats soften and bind.
2. Heat the oil in a pan over medium heat; tip in the frozen veg, fry 2 minutes until thawed and sizzling.
3. Pour in the oat-egg mix, scatter the bread crumbs on top; cook 3 minutes until the edges set and smell toasty.
4. Flip in half like an omelette, cook 1 more minute until golden and firm.
5. Slide onto a plate, dollop with yogurt, eat hot — straight from the pan if you hate washing up.

Soft custardy middle, crisp golden edges, sweet corn pops, cool tangy yogurt.

Protein: ~30 g per serving (eggs 12 g, yogurt 10 g, oats 5 g, bread 3 g).`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} characters)`);
