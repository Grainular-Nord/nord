export const STOP_WORDS = new Set([
    'a',
    'an',
    'and',
    'can',
    'do',
    'does',
    'for',
    'how',
    'i',
    'in',
    'is',
    'it',
    'of',
    'the',
    'to',
    'with',
]);

/** A term in a page title or heading says more than one in the text. */
export const TITLE_WEIGHT = 3;

/** How quickly repeating a term stops adding to the score. */
export const REPEAT_DAMPING = 1.5;

/** The landing page only teases topics other pages explain. */
export const LANDING_PAGE_WEIGHT = 0.5;

/** Add-on packages reuse core terms, so a general question should reach the core guides first. */
export const ECOSYSTEM_WEIGHT = 0.8;
