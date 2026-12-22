---
title: Tabs
description: Switch between related panels in the same place.
playground:
    factory: { name: createTabs, values: [npm, pnpm, bun] }
    children:
        - component: TabList
          bind: { label: label }
          children:
              - { component: Tab, props: { value: npm }, bind: { children: tab } }
              - { component: Tab, props: { value: pnpm, children: pnpm } }
              - { component: Tab, props: { value: bun, children: Bun }, bind: { disabled: disabled } }
        - { component: TabPanel, props: { value: npm }, bind: { children: content } }
        - { component: TabPanel, props: { value: pnpm, children: pnpm add @grainular/runes } }
        - { component: TabPanel, props: { value: bun, children: bun add @grainular/runes } }
    fields:
        label: { label: List label, initial: Package manager }
        tab: { label: First tab, initial: npm }
        content: { label: First panel, initial: npm install @grainular/runes }
        disabled: { label: Disable Bun, initial: false }
---

## Usage

Register the names of your tabs. `createTabs` returns the connected parts, and the first name starts out selected. The names are type-checked, so a `Tab` with the value `nmp` is an error.

```ts
import { html } from '@grainular/nord';
import { createTabs } from '@grainular/runes';

export const Install = () => {
    const { TabList, Tab, TabPanel } = createTabs(['npm', 'pnpm']);
    return html`
        ${TabList({
            label: 'Package manager',
            children: [Tab({ value: 'npm', children: 'npm' }), Tab({ value: 'pnpm', children: 'pnpm' })],
        })}
        ${TabPanel({ value: 'npm', children: 'npm install @grainular/runes' })}
        ${TabPanel({ value: 'pnpm', children: 'pnpm add @grainular/runes' })}
    `;
};
```

In a `.nord` template, use the same parts as tags.

```ts
import { html } from '@grainular/nord';
import { createTabs } from '@grainular/runes';

export const Install = () => {
    const { TabList, Tab, TabPanel } = createTabs(['npm', 'pnpm']);
    return html`
        <TabList label="Package manager">
            <Tab value="npm">npm</Tab>
            <Tab value="pnpm">pnpm</Tab>
        </TabList>
        <TabPanel value="npm">npm install @grainular/runes</TabPanel>
        <TabPanel value="pnpm">pnpm add @grainular/runes</TabPanel>
    `;
};
```

The `label` names the list for assistive technology. Panels can go anywhere on the page, and `disabled` turns off a single tab.

Panels stay in the document while hidden, so form input inside them survives a switch. Switching needs client JavaScript. Static HTML shows the first panel.

## Keyboard

Only the selected tab is in the tab order. The left and right arrow keys select the neighboring tab and wrap at the ends. Home and End select the first and last tab. Disabled tabs are skipped. Tab moves on to the visible panel.

## Read and change the selection

`selected` is a grain holding the name of the selected tab. Set it to switch tabs or to start on another one, and subscribe to it to react to changes.

```ts
import { createTabs } from '@grainular/runes';

export const orderTabs = createTabs(['details', 'history']);

export const showHistory = () => orderTabs.selected.set('history');
```
