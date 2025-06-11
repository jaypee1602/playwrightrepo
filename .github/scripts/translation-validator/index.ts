import { de } from '../../../src/app/i18n/locales/de';
import { en } from '../../../src/app/i18n/locales/en';

type Translations = Record<string, any>;

const languages: Record<string, Translations> = {
    de,
    en,
};

function getAllKeys(obj: Translations, prefix = ''): string[] {
    return Object.entries(obj).flatMap(([key, value]) => {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (typeof value === 'object' && value !== null) {
            return getAllKeys(value, fullKey);
        }
        return fullKey;
    });
}

function compareTranslations(allLangs: Record<string, Translations>) {
    const allKeysPerLang: Record<string, Set<string>> = {};
    const allKeysUnion = new Set<string>();

    // Collect keys for each language
    for (const [lang, content] of Object.entries(allLangs)) {
        const keys = getAllKeys(content);
        allKeysPerLang[lang] = new Set(keys);
        keys.forEach(k => allKeysUnion.add(k));
    }

    // Compare each language to the union
    for (const [lang, keys] of Object.entries(allKeysPerLang)) {
        const missing = [...allKeysUnion].filter(key => !keys.has(key));
        if (missing.length > 0) {
            console.log(`# ❌ Missing keys in "${lang}":`);
            missing.forEach(k => console.log(`- ${k}`));
        } else {
            console.log(`# ✅ "${lang}" has all keys.`);
        }
    }
}

compareTranslations(languages);