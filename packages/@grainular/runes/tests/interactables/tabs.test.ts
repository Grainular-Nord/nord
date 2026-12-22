// @vitest-environment jsdom
import { html, mount } from '@grainular/nord';
import { afterEach, expect, it } from 'vitest';
import { createTabs } from '../../src';
import { render } from '../helpers/render';

let cleanup = () => {};
afterEach(() => cleanup());

const example = () => {
    const tabs = createTabs(['one', 'two', 'three']);
    const { TabList, Tab, TabPanel } = tabs;
    const view = () =>
        html`${TabList({
            label: 'Demo',
            children: [
                Tab({ value: 'one', children: html`<b>One</b>` }),
                Tab({ value: 'two', disabled: true, children: 'Two' }),
                Tab({ value: 'three', children: 'Three' }),
            ],
        })}
        ${TabPanel({ value: 'one', class: 'intro', children: 'First' })}
        ${TabPanel({ value: 'two', children: 'Second' })} ${TabPanel({ value: 'three', children: 'Third' })}`;
    return { tabs, view };
};

const setup = () => {
    const { tabs, view } = example();
    const host = document.body.appendChild(document.createElement('div'));
    const dispose = mount(view, { to: host });
    cleanup = () => {
        host.remove();
        dispose();
    };
    const tab = (value: string) =>
        [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')].find(
            (node) => node.textContent!.trim().toLowerCase() === value,
        )!;
    const press = (key: string, init: KeyboardEventInit = {}) => {
        const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
        document.activeElement!.dispatchEvent(event);
        return event;
    };
    const visible = () =>
        [...host.querySelectorAll('[role="tabpanel"]:not([hidden])')].map((node) => node.textContent!.trim());
    return { tabs, host, tab, press, visible };
};

it('renders linked tabs and only the initial panel in static HTML', () => {
    const host = render(example().view);
    expect(host.querySelector('[role="tablist"]')!.getAttribute('aria-label')).toBe('Demo');
    expect(host.querySelectorAll('[data-rune="tabs"] > [data-part="tab"]')).toHaveLength(3);
    for (const tab of host.querySelectorAll('[role="tab"]')) {
        const panel = host.querySelector('#' + tab.getAttribute('aria-controls'))!;
        const selected = tab.textContent!.trim() === 'One';
        expect(panel.getAttribute('aria-labelledby')).toBe(tab.id);
        expect(panel.hasAttribute('hidden')).toBe(!selected);
        expect(tab.getAttribute('aria-selected')).toBe(String(selected));
        expect(tab.getAttribute('tabindex')).toBe(selected ? '0' : '-1');
        expect(tab.getAttribute('type')).toBe('button');
    }
});

it('selects on click, including from content inside a tab', () => {
    const { tabs, host, tab, visible } = setup();
    tab('three').click();
    expect(tabs.selected()).toBe('three');
    expect(visible()).toEqual(['Third']);
    tab('two').click();
    expect(tabs.selected()).toBe('three');
    host.querySelector('b')!.click();
    expect(visible()).toEqual(['First']);
});

it('moves focus and selection with the keyboard, wrapping and skipping disabled tabs', () => {
    const { tab, press, visible } = setup();
    tab('one').focus();
    for (const [key, value, panel] of [
        ['ArrowRight', 'three', 'Third'],
        ['ArrowRight', 'one', 'First'],
        ['ArrowLeft', 'three', 'Third'],
        ['Home', 'one', 'First'],
        ['End', 'three', 'Third'],
    ] as const) {
        expect(press(key).defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(tab(value));
        expect(visible()).toEqual([panel]);
    }
});

it('leaves other keys and browser shortcuts alone', () => {
    const { tabs, tab, press } = setup();
    tab('one').focus();
    expect(press('ArrowRight', { altKey: true }).defaultPrevented).toBe(false);
    expect(press('ArrowDown').defaultPrevented).toBe(false);
    expect(tabs.selected()).toBe('one');
});

it('mirrors the arrow keys in right-to-left layouts', () => {
    const { tabs, host, tab, press } = setup();
    host.querySelector<HTMLElement>('[role="tablist"]')!.style.direction = 'rtl';
    tab('three').click();
    tab('three').focus();
    press('ArrowRight');
    expect(tabs.selected()).toBe('one');
    press('ArrowRight');
    expect(tabs.selected()).toBe('three');
});

it('follows the value without moving focus', () => {
    const { tabs, tab, visible } = setup();
    tab('one').focus();
    tabs.selected.set('three');
    expect(visible()).toEqual(['Third']);
    expect(tab('three').getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tab('one'));
});

it('forwards native attributes to the parts', () => {
    const host = render(example().view);
    expect(host.querySelector('[role="tabpanel"].intro')?.textContent!.trim()).toBe('First');
    expect(host.querySelectorAll('[role="tab"][disabled]')).toHaveLength(1);
});

it('only accepts registered names and keeps IDs valid and separate between groups', () => {
    const groups = [createTabs(['My files', 'Shared']), createTabs(['My files', 'Shared'])];
    // @ts-expect-error The name is not registered.
    groups[0]!.Tab({ value: 'Shred', children: '' });
    const host = render(() => html`${groups.map(({ Tab }) => Tab({ value: 'My files', children: '' }))}`);
    const ids = [...host.querySelectorAll('button')].map(({ id }) => id);
    expect(new Set(ids).size).toBe(2);
    for (const id of ids) expect(id).not.toMatch(/\s/);
});
