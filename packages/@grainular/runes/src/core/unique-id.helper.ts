// Unlike randomUUID, getRandomValues also works on plain HTTP pages.
export const uniqueId = (prefix: string) => `${prefix}-${crypto.getRandomValues(new Uint32Array(2)).join('')}`;
