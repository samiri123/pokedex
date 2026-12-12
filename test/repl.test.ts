import { cleanInput } from "../src/repl.ts";
import { describe, expect, test } from "vitest";

describe.each([
  { input: " hello world ", expected: ["hello", "world"] },
  { input: " ", expected: [] },
  {
    input: "  hello  ",
    expected: ["hello"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "Prof. Dr. Hafiz-al-quran Said Soliaman Ashna Amiri Aryoubi Zazai",
    expected: [
      "prof.",
      "dr.",
      "hafiz-al-quran",
      "said",
      "soliaman",
      "ashna",
      "amiri",
      "aryoubi",
      "zazai",
    ],
  },
])(`cleanInput($input)`, ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);
    expect(actual).toEqual(expected);
  });
});
