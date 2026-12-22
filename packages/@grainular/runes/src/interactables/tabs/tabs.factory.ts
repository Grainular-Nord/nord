import { derived, grain } from '@grainular/grains';
import { attr, html, on } from '@grainular/nord';
import { arrowNavigation } from '../../core/arrow-navigation.helper';
import { uniqueId } from '../../core/unique-id.helper';
import type { TabListProps, TabPanelProps, TabProps } from './tabs.types';

export const createTabs = <Value extends string>(values: readonly Value[]) => {
    const id = uniqueId('tabs');
    const selected = grain(values[0]!);
    const tabId = (value: Value) => `${id}-tab-${values.indexOf(value)}`;
    const panelId = (value: Value) => `${id}-panel-${values.indexOf(value)}`;

    const TabList = ({ label, children, ...rest }: TabListProps) =>
        html`<div
            data-rune="tabs"
            role="tablist"
            aria-label="${label}"
            ${on('keydown', arrowNavigation('[role="tab"]:not(:disabled)'))}
            ${attr(rest)}
        >
            ${children}
        </div>`;

    // Arrow keys select by moving focus. The click handler covers Safari, which does not focus a clicked button.
    const Tab = ({ value, children, ...rest }: TabProps<Value>) => {
        const select = () => selected.set(value);
        return html`<button
            data-part="tab"
            type="button"
            role="tab"
            id="${tabId(value)}"
            aria-controls="${panelId(value)}"
            aria-selected="${derived(selected, (current) => current === value)}"
            tabindex="${derived(selected, (current) => (current === value ? 0 : -1))}"
            ${on('focus', select)}
            ${on('click', select)}
            ${attr(rest)}
        >
            ${children}
        </button>`;
    };

    const TabPanel = ({ value, children, ...rest }: TabPanelProps<Value>) =>
        html`<div
            data-part="panel"
            role="tabpanel"
            id="${panelId(value)}"
            aria-labelledby="${tabId(value)}"
            tabindex="0"
            ${attr({ ...rest, hidden: derived(selected, (current) => current !== value) })}
        >
            ${children}
        </div>`;

    return { selected, TabList, Tab, TabPanel };
};
