export type Case = {
  input: [number[], number];
  expected: number[];
  note?: string;
};

export function solve(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i += 1) {
    const value = nums[i];
    const need = target - value;
    const j = seen.get(need);
    if (j !== undefined) {
      return [j, i];
    }
    seen.set(value, i);
  }
  return [];
}

export const cases: Case[] = [
  {
    input: [[2, 7, 11, 15], 9],
    expected: [0, 1],
    note: "unique answer"
  },
  {
    input: [[3, 2, 4], 6],
    expected: [1, 2]
  },
  {
    input: [[3, 3], 6],
    expected: [0, 1]
  }
];
