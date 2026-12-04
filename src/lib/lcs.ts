export const MAX_TEXT_LENGTH = 1_000;

export interface LcsResult {
  subsequence: string;
  length: number;
  similarity: number;
  firstLength: number;
  secondLength: number;
}

export function findLongestCommonSubsequence(firstText: string, secondText: string): LcsResult {
  const first = Array.from(firstText);
  const second = Array.from(secondText);
  const firstLength = first.length;
  const secondLength = second.length;
  const width = secondLength + 1;
  const table = new Uint32Array((firstLength + 1) * width);

  for (let i = 1; i <= firstLength; i += 1) {
    for (let j = 1; j <= secondLength; j += 1) {
      const current = i * width + j;
      if (first[i - 1] === second[j - 1]) {
        table[current] = table[(i - 1) * width + j - 1] + 1;
      } else {
        table[current] = Math.max(table[(i - 1) * width + j], table[i * width + j - 1]);
      }
    }
  }

  const subsequence: string[] = [];
  let i = firstLength;
  let j = secondLength;

  while (i > 0 && j > 0) {
    if (first[i - 1] === second[j - 1]) {
      subsequence.push(first[i - 1]);
      i -= 1;
      j -= 1;
    } else if (table[(i - 1) * width + j] >= table[i * width + j - 1]) {
      i -= 1;
    } else {
      j -= 1;
    }
  }

  const length = table[firstLength * width + secondLength];
  const similarity =
    firstLength + secondLength === 0 ? 100 : (2 * length * 100) / (firstLength + secondLength);

  return {
    subsequence: subsequence.reverse().join(""),
    length,
    similarity,
    firstLength,
    secondLength,
  };
}
