export type Page = {
    /** Route on the documentation site, such as `/structs/lists`. */
    path: string;
    title: string;
    description: string;
    content: string;
};

/** The part of a page under one heading, which is what a search returns. */
export type Section = {
    path: string;
    heading: string;
    content: string;
};
