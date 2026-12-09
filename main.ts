// Wi-Fi Password Punchline Sprint — entry program.
//
// One line of comedy about Wi-Fi passwords, written to
// /output/entry.txt. The joke: a password chosen for being
// unforgettable turns out to be unforgettable for the wrong
// reason, and every guest who joins gets the family history
// thrown in free.
// Mum knows. Mum has always known. The guest network is her revenge.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

interface Punchline {
  setup: string;
  turn: string;
  destination: string;
  ceiling: number;
}

const entry: Punchline = {
  setup: "Our Wi-Fi password is Dad's ex's birthday",
  turn: "so every guest who joins the network learns a little family history.",
  destination: "/output/entry.txt",
  ceiling: 140,
};

function compose(p: Punchline): string {
  return `${p.setup}, ${p.turn}`;
}

function validate(candidate: string, ceiling: number): string[] {
  const complaints: string[] = [];
  if (candidate.trim().length === 0) {
    complaints.push("the line is blank");
  }
  if (candidate.length > ceiling) {
    complaints.push(
      `the line runs ${candidate.length} characters, over the ${ceiling} allowed`,
    );
  }
  if (/[\r\n]/.test(candidate)) {
    complaints.push("the line must stay on one line");
  }
  return complaints;
}

async function publish(text: string, destination: string): Promise<void> {
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, text, "utf8");
}

async function main(): Promise<void> {
  const line = compose(entry);
  const complaints = validate(line, entry.ceiling);
  if (complaints.length > 0) {
    for (const complaint of complaints) {
      console.error(`refusing to write entry: ${complaint}`);
    }
    process.exitCode = 1;
    return;
  }
  await publish(line, entry.destination);
  console.log(`wrote ${line.length} characters to ${entry.destination}`);
}

main();
