// @vitest-environment jsdom
import { mount } from '@grainular/nord';
import { expect, it } from 'vitest';
import {
    Table,
    TableCaption,
    TableHeader,
    TableBody,
    TableFooter,
    TableRow,
    TableHeaderCell,
    TableCell,
} from '../../src';
import { render } from '../helpers/render';

const report = () =>
    Table({
        children: [
            TableCaption({ children: 'Release checks' }),
            TableHeader({
                children: TableRow({
                    children: [
                        TableHeaderCell({ scope: 'col', children: 'Package' }),
                        TableHeaderCell({ scope: 'col', children: 'Status' }),
                    ],
                }),
            }),
            TableBody({
                children: TableRow({
                    children: [
                        TableHeaderCell({ scope: 'row', children: 'Runes' }),
                        TableCell({ children: '<passed>' }),
                    ],
                }),
            }),
            TableFooter({ children: TableRow({ children: TableCell({ colSpan: 2, children: '1 check' }) }) }),
        ],
    });

function checkTable(host: HTMLElement) {
    const table = host.querySelector<HTMLTableElement>('table[data-rune="table"]')!;
    expect(table.caption?.textContent?.trim()).toBe('Release checks');
    expect(table.tHead?.rows[0]?.cells[1]?.scope).toBe('col');
    const row = table.tBodies[0]!.rows[0]!;
    expect(row.cells[0]?.scope).toBe('row');
    expect(row.cells[1]?.tagName).toBe('TD');
    expect(row.cells[1]?.textContent).toBe('<passed>');
    expect(row.cells[1]?.hasAttribute('rowspan')).toBe(false);
    expect(table.tFoot?.rows[0]?.cells[0]?.colSpan).toBe(2);
}

it('preserves table semantics in static HTML', () => checkTable(render(report)));

it('mounts rows and cells inside their native sections', () => {
    const host = document.createElement('div');
    const dispose = mount(report, { to: host });
    try {
        checkTable(host);
    } finally {
        dispose();
    }
});

it('supports grouped headers and data cells spanning rows without adding sections', () => {
    const host = render(() =>
        Table({
            children: TableBody({
                children: [
                    TableRow({
                        children: [
                            TableHeaderCell({ scope: 'rowgroup', rowSpan: 2, children: 'Docs' }),
                            TableCell({ rowSpan: 0, children: 'All' }),
                            TableCell({ children: 'Runes' }),
                        ],
                    }),
                    TableRow({ children: TableCell({ children: 'Aurora' }) }),
                ],
            }),
        }),
    );
    expect(host.querySelector('thead,caption,tfoot')).toBeNull();
    expect(host.querySelector('th[scope="rowgroup"]')?.getAttribute('rowspan')).toBe('2');
    expect(host.querySelector('td')?.getAttribute('rowspan')).toBe('0');
});
