import { grain } from '@grainular/grains';
import { beforeEach, describe, expect, test } from 'vitest';
import { $each, $if, html, mount } from '../src';
import { setup } from './setup';

type Entry = ReturnType<typeof createEntry>;
const createEntry = (name: string, isOpen = false) => ({ name, isOpen: grain(isOpen) });

const Details = ({ name, isOpen }: Entry) => html`${$if(isOpen).$then(() => html`<i>details-${name} </i>`)}`;
const DetailsLast = (entry: Entry) => html`<b>${entry.name} </b>${Details(entry)}`;
const DetailsFirst = (entry: Entry) => html`${Details(entry)}<b>${entry.name} </b>`;

const app = () => document.querySelector('#app');
const text = () => app()?.textContent?.replace(/\s+/g, ' ').trim();

describe('[Nørd Runtime] Lists with structs at the root of a row', () => {
    beforeEach(() => setup());

    test('should move content that was rendered after the row was created', () => {
        const [a, b, c] = [createEntry('a'), createEntry('b'), createEntry('c')];
        const entries = grain([a, b, c]);
        mount(() => html`${$each(entries).$as(DetailsLast)}`, { to: app() });

        a.isOpen.set(true);
        entries.set([b, c, a]);

        expect(text()).toBe('b c a details-a');
    });

    test('should not bring back content that was removed before a move', () => {
        const [a, b, c] = [createEntry('a', true), createEntry('b'), createEntry('c')];
        const entries = grain([a, b, c]);
        mount(() => html`${$each(entries).$as(DetailsLast)}`, { to: app() });

        a.isOpen.set(false);
        entries.set([b, c, a]);

        expect(text()).toBe('b c a');
    });

    test('should insert in front of a row whose first content was removed', () => {
        const [a, b] = [createEntry('a', true), createEntry('b')];
        const entries = grain([a, b]);
        mount(() => html`${$each(entries).$as(DetailsFirst)}`, { to: app() });

        a.isOpen.set(false);
        entries.set([createEntry('new'), a, b]);

        expect(text()).toBe('new a b');
    });

    test('should render a repeated key once and remove it with the list', () => {
        const names = grain(['a', 'a', 'b']);
        mount(() => html`${$each(names).$as((name) => html`<b>${name} </b>`)}`, { to: app() });
        expect(text()).toBe('a b');

        names.set([]);
        expect(text()).toBe('');
    });
});
