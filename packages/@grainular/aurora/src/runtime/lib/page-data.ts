export const pageDataElementId = 'aurora-page-data';

type PageDataScope = { data: Record<string, unknown>; path: string };

let currentPage: PageDataScope | undefined;
let clientPage: PageDataScope | undefined;

export const withPageData = <Value>(scope: PageDataScope, render: () => Value) => {
    const previous = currentPage;
    currentPage = scope;
    try {
        return render();
    } finally {
        currentPage = previous;
    }
};

// The client reads its own page's data once; it never changes within a page load.
export const getPageData = () => {
    if (currentPage) return currentPage;
    if (clientPage) return clientPage;
    if (typeof document === 'undefined') return { data: {}, path: '' };

    const path = document.location.pathname;
    const data = document.getElementById(pageDataElementId)?.textContent;
    clientPage = data ? { data: JSON.parse(data) as PageDataScope['data'], path } : { data: {}, path };
    return clientPage;
};
