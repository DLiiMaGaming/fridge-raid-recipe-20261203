import { mkdirSync, writeFileSync } from "node:fs";

// Fridge-Raid Sunrise Skillet: a 10-minute, high-protein breakfast a student
// can cook from a basic fridge — eggs, oats, yogurt, bread, frozen veg —
// in one ordinary pan. The program writes the full recipe to /output/entry.txt.
const entry = `FRIDGE-RAID SUNRISE SKILLET — 10 minutes, 1 pan, ~30 g protein

Ingredients (1 serving):
- 2 eggs
- 40 g rolled oats
- 100 g Greek yogurt, plus 1 tbsp to serve
- 1/2 cup frozen peas and sweetcorn
- 1 slice bread, torn into crumbs
- 1 tbsp oil, 1/2 tsp paprika, 1/4 tsp garlic powder, salt and pepper

Steps:
1. Beat the eggs with the yogurt, oats, paprika, garlic powder, salt and pepper; rest 1 minute while the pan heats.
2. Heat the oil in a pan over medium heat; tip in the frozen veg and fry 2 minutes until thawed and sizzling.
3. Pour in the oat-egg mix, scatter the bread crumbs on top, and cook 3 minutes until the edges set and smell toasty.
4. Flip in half like an omelette, cook 1 more minute until golden and firm.
5. Slide onto a plate, dollop with yogurt, and eat hot — straight from the pan if you hate washing up.

Crisp golden edges, a soft steamy middle, sweet pops of corn and cool tangy yogurt.

Protein: ~30 g per serving (eggs 12 g, yogurt 10 g, oats 5 g, bread 3 g).`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${[...entry].length} chars)`);
