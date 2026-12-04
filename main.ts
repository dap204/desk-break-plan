import { mkdirSync, writeFileSync } from "node:fs";

const deskBreakPlan = `7-DAY DESK-BREAK PLAN (5 minutes a day, no equipment)
Day 1 — Neck & shoulders: ear-to-shoulder tilts 20s each side x2; shoulder rolls x10 each way; chin tucks x8.
Day 2 — Eyes: 20-20-20 rule (look 20 feet away for 20 seconds) x3; slow blinks x10; palming 30s.
Day 3 — Posture reset: stand up, wall angels x8; doorway chest opener 30s; sit tall, feet flat, screen at eye level.
Day 4 — Breathing: box breathing 4-4-4-4 x6 rounds; longer exhales 4-in/6-out x5.
Day 5 — Back & hips: standing side bends x6 each side; hip-flexor lunge stretch 30s each side; gentle torso twists x8.
Day 6 — Legs & circulation: calf raises x15; ankle circles x10 each way; march in place 1 minute.
Day 7 — Full reset: 1 minute each — neck rolls, shoulder rolls, standing forward fold, box breathing, walk to get water.
Rule: stand up first; the phone stays on the desk.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", deskBreakPlan, "utf8");
