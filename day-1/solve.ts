import * as fs from "fs";

const getInput = () => {
  const puzzleInput = fs
    .readFileSync("day-1/input.txt", { encoding: "utf8" })
    .trim()
    .split("\n")
    .map(Number);
  return puzzleInput;
};

const partOne = (puzzleInput: number[]) => {
  const counts = new Map<number, number>();
  for (const n of puzzleInput) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((product, [n]) => product * n, 1);
};
const partTwo = (puzzleInput: number[]) => {
  const counts = new Map<number, number>();
  for (const n of puzzleInput) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((product, [n]) => product * n, 1);
};

const main = () => {
  const puzzleInput = getInput();

  console.table({
    partOne: partOne(puzzleInput),
    partTwo: partTwo(puzzleInput),
  });
};

main();
