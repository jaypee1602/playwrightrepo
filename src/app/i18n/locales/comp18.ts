import { de } from './de';
import { en } from './en';
import { es } from './es';

function findDiffKeys(base, obj2) {
  const diffs: string[] = [];

  for (const key in base) {
    if (!(key in obj2)) {
      diffs.push(`Property '${key}' is missing in foreign language`);
    }
  }

  for (const key in obj2) {
    if (!(key in base)) {
      diffs.push(`Property '${key}' is missing in base language`);
    }
  }

  return diffs;
}

const diffToEn = findDiffKeys(de, en);
const diffToEs = findDiffKeys(de, es);

console.group('English');
console.log(diffToEn);
console.groupEnd();

console.group('Español');
console.log(diffToEs);
console.groupEnd();
