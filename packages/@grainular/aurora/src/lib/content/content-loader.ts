import type { AuroraPageMeta } from '../config/config';

export type AuroraContentEntry = {
    slug?: string;
    data: Record<string, unknown>;
    meta?: AuroraPageMeta;
};

export type AuroraContentLoader = () => Promise<AuroraContentEntry | (AuroraContentEntry & { slug: string })[]>;
