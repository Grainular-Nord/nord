import type { Page } from './page.types.ts';
import { LANDING_PAGE_WEIGHT, REPEAT_DAMPING, STOP_WORDS, TITLE_WEIGHT } from './search.constants.ts';
import { splitSections } from './split-sections.ts';

type SearchOptions = {
    pages: Page[];
    query: string;
    limit: number;
};

// Punctuation is dropped, so `each` also finds `$each`.
const tokenize = (text: string) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];

const countMatches = (words: string[], term: string) => words.filter((word) => word.startsWith(term)).length;

export const searchPages = ({ pages, query, limit }: SearchOptions) => {
    const terms = [...new Set(tokenize(query))].filter((term) => !STOP_WORDS.has(term));
    const documents = pages.flatMap((page) =>
        splitSections(page).map((section) => ({
            section,
            title: tokenize(`${page.title} ${section.heading}`),
            body: tokenize(section.content),
        })),
    );

    // Terms found in few sections say more about what the query is after.
    const weighted = terms.map((term) => {
        const hits = documents.filter(({ title, body }) => countMatches([...title, ...body], term)).length;
        return { term, weight: Math.log(1 + documents.length / (1 + hits)) };
    });

    return documents
        .map(({ section, title, body }) => {
            const relevance = weighted.reduce((total, { term, weight }) => {
                const inTitle = countMatches(title, term) ? TITLE_WEIGHT : 0;
                const inBody = countMatches(body, term);
                return total + weight * (inTitle + inBody / (inBody + REPEAT_DAMPING));
            }, 0);

            return { section, score: relevance * (section.path === '/' ? LANDING_PAGE_WEIGHT : 1) };
        })
        .filter(({ score }) => score > 0)
        .toSorted((left, right) => right.score - left.score)
        .slice(0, limit)
        .map(({ section }) => section);
};
