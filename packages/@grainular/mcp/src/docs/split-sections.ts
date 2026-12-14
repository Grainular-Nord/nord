import type { Page, Section } from './page.types.ts';

const CODE_FENCE = /^```[\s\S]*?^```/gm;
const HEADING = /^#{1,3} +(.+)$/gm;

export const splitSections = ({ path, title, content }: Page): Section[] => {
    // A `#` comment in a code sample is not a heading. Masking keeps the length, so offsets still fit `content`.
    const masked = content.replace(CODE_FENCE, (block) => block.replaceAll('#', ' '));
    const headings = [...masked.matchAll(HEADING)].map(({ index, 1: heading }) => ({ index, heading: heading! }));
    const starts = [{ index: 0, heading: title }, ...headings];

    return (
        starts
            .map(({ index, heading }, position) => ({
                path,
                heading,
                content: content.slice(index, starts[position + 1]?.index).trim(),
            }))
            // A lone heading with nothing under it answers no question.
            .filter((section) => section.content.includes('\n'))
    );
};
