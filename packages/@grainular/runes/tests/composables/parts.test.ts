// @vitest-environment jsdom
import { html, mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
    ButtonGroup,
    ButtonGroupSeparator,
    ButtonGroupText,
    Callout,
    CalloutBody,
    CalloutIcon,
    CalloutTitle,
    CalloutContent,
    CalloutActions,
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
    CardMedia,
    Details,
    DetailsSummary,
    DetailsContent,
    Empty,
    EmptyMedia,
    EmptyTitle,
    EmptyDescription,
    EmptyActions,
    Item,
    ItemBody,
    ItemMedia,
    ItemTitle,
    ItemActions,
    ItemDescription,
} from '../../src';
import { render } from '../helpers/render';

const parts = (root: Element) => [...root.children].map((child) => child.getAttribute('data-part'));

it('preserves explicit card order and keeps nested header parts together', () => {
    const host = render(() =>
        Card({
            children: [
                CardHeader({ children: [CardTitle({ children: 'Report' }), CardDescription({ children: 'March' })] }),
                CardMedia({ children: 'Graph' }),
                CardContent({ children: 'Results' }),
                CardFooter({ children: 'Export' }),
            ],
        }),
    );
    expect(parts(host.querySelector('article')!)).toEqual(['header', 'media', 'content', 'footer']);
    expect(parts(host.querySelector('header')!)).toEqual(['title', 'description']);
});

it('passes arbitrary children through without adding part wrappers', () => {
    const children = () => [html`<hr />`, ItemTitle({ children: 'Draft' })];
    for (const component of [Card, Empty, Callout, Item, Details]) {
        const host = render(() => component({ children: children() }));
        expect(parts(host.firstElementChild!)).toEqual([null, 'title']);
    }
    const avatar = render(() => Avatar({ label: 'Guest', children: 'G' }));
    expect(avatar.firstElementChild?.innerHTML).toBe('G');
});

it('wraps ordinary fragment arrays only when given as named content', () => {
    const host = render(() => Card({ header: 'Report', content: [html`<hr />`, ItemTitle({ children: 'Draft' })] }));
    expect(parts(host.querySelector('article')!)).toEqual(['header', 'content']);
    expect(host.querySelector('[data-part="content"] > [data-part="title"]')?.textContent).toBe('Draft');
});

it('uses one native summary and one content region when given explicit parts', () => {
    const host = document.createElement('div');
    const dispose = mount(
        () => Details({ children: [DetailsSummary({ children: 'More' }), DetailsContent({ children: 'Body' })] }),
        { to: host },
    );
    try {
        expect(parts(host.querySelector('details')!)).toEqual(['summary', 'content']);
        expect(host.querySelectorAll('summary')).toHaveLength(1);
        expect(host.querySelectorAll('[data-part="content"]')).toHaveLength(1);
        host.querySelector('summary')!.click();
        expect(host.querySelector('details')!.open).toBe(true);
    } finally {
        dispose();
    }
});

it('keeps the callout announcement and decorative icon outside the explicit body', () => {
    const host = render(() =>
        Callout({
            announce: 'polite',
            children: [
                CalloutIcon({ children: '!' }),
                CalloutBody({
                    children: [
                        CalloutTitle({ children: 'Saved' }),
                        CalloutContent({ children: 'Draft' }),
                        CalloutActions({ children: 'Undo' }),
                    ],
                }),
            ],
        }),
    );
    expect(parts(host.querySelector('[role="status"]')!)).toEqual(['icon', 'body']);
    expect(host.querySelector('[data-part="icon"]')?.getAttribute('aria-hidden')).toBe('true');
    expect(parts(host.querySelector('[data-part="body"]')!)).toEqual(['title', 'content', 'actions']);
});

it('supports explicit empty state and item layouts', () => {
    const host = render(
        () =>
            html`${Empty({ children: [EmptyMedia({ children: 'Illustration' }), EmptyTitle({ children: 'Inbox' }), EmptyDescription({ children: 'All read' }), EmptyActions({ children: 'Refresh' })] })}
            ${Item({ children: [ItemMedia({ children: 'PDF' }), ItemBody({ children: [ItemTitle({ children: 'File' }), ItemDescription({ children: 'New' })] }), ItemActions({ children: 'Download' })] })}`,
    );
    expect(parts(host.querySelector('[data-rune="empty"]')!)).toEqual(['media', 'title', 'description', 'actions']);
    expect(parts(host.querySelector('[data-rune="item"]')!)).toEqual(['media', 'body', 'actions']);
    expect(parts(host.querySelector('[data-part="body"]')!)).toEqual(['title', 'description']);
});

it('includes a decorative separator and readable text inside a button group', () => {
    const host = render(() =>
        ButtonGroup({
            children: [ButtonGroupText({ children: 'Format' }), ButtonGroupSeparator(), html`<button>CSV</button>`],
        }),
    );
    expect(host.querySelector('[data-part="separator"]')?.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelector('[data-part="text"]')?.textContent).toBe('Format');
});

it('finds an avatar fallback after the image and restores it on error', async () => {
    const host = document.body.appendChild(document.createElement('div'));
    const dispose = mount(
        () =>
            Avatar({ label: 'Ada', children: [AvatarImage({ src: '/ada.jpg' }), AvatarFallback({ children: 'AL' })] }),
        { to: host },
    );
    try {
        await new Promise((resolve) => setTimeout(resolve, 0));
        const image = host.querySelector('img')!;
        const fallback = host.querySelector<HTMLElement>('[data-part="fallback"]')!;
        image.dispatchEvent(new Event('load'));
        expect([image.hidden, fallback.hidden]).toEqual([false, true]);
        image.dispatchEvent(new Event('error'));
        expect([image.hidden, fallback.hidden]).toEqual([true, false]);
    } finally {
        dispose();
        host.remove();
    }
});
