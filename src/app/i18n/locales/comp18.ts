import { de } from './de';

const base = de;

function findDiffKeys(base, obj2) {
  const diffs: string[] = [];

  for (const key in base) {
    if (!(key in obj2)) {
      diffs.push(`Property '${key}' is missing in obj2`);
    }
  }

  for (const key in obj2) {
    if (!(key in base)) {
      diffs.push(`Property '${key}' is missing in base`);
    }
  }

  console.log(diffs);
  return diffs;
}
