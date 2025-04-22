export function normalizeClassInput(value?: string | string[], fallback = undefined): string[] | undefined {
    if (!value) return fallback;
    if (Array.isArray(value)) return value;
    return value.split(' ').filter(Boolean);
}
