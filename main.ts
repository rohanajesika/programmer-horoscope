// Funniest One-Line Programmer Horoscope — make.fun entry (@ronasika).
//
// The entry is one hand-written line. It is a horoscope in voice (second
// person, a forecast about the week ahead) whose joke lands on a truth
// every developer recognises: a two-point ticket never stays two points.
// The vivid hook is visual — the stars themselves line up as a burndown
// chart, and a burndown chart is only funny when it points up.
//
// v1: "Your stars align this week into a burndown chart pointing up — your
// two-point ticket has invited friends."
// (v1 kept the scope-creep truth but the twist "invited friends" lands soft:
// friends can leave. v2 sharpens it to "just had twins" — the ticket
// multiplied, and twins do not go away.)

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your stars align this week into a burndown chart pointing up — your two-point ticket just had twins.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
