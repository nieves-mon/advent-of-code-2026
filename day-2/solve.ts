import * as fs from "fs";

const getInput = () => {
  const puzzleInput = fs
    .readFileSync("day-2/input.txt", { encoding: "utf8" })
    .trim()
    .split("");
  return puzzleInput;
};

const color: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const partOne = (puzzleInput: string[]) => {
  let distance = 0;
  let currColor = 0;

  for (const nextPos of puzzleInput) {
    const colorId = color[nextPos];

    if (colorId === undefined) {
      throw new Error(`Invalid color: ${nextPos}`);
    }

    if (colorId === currColor) {
      distance += 6;
      continue;
    }

    const diff = Math.abs(colorId - currColor);

    if (colorId < currColor) {
      distance += 6 - diff;
    } else {
      distance += diff;
    }

    currColor = colorId;
  }

  return distance;
};
const partTwo = (puzzleInput: string[]) => {};

const main = () => {
  const puzzleInput = getInput();

  console.table({
    partOne: partOne(puzzleInput),
    partTwo: partTwo(puzzleInput),
  });
};

main();
