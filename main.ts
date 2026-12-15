import { mkdirSync, writeFileSync } from 'fs';
// Final excuse, revised: perfectionism, avoidance, then the calendar wins.
const line = "Sorry it's late: I spent two days making it perfect, one day avoiding your feedback, and this morning learning the deadline was yesterday.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
