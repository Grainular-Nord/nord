import type { AuroraLayoutProps } from '@grainular/aurora';
import { Docs, renderComponentHost } from '@grainular/aurora/runtime';
import { html } from '@grainular/nord';
import { guideFor } from './descriptions';
import { currentComponent } from './guide';
import Playground from './playground';

export default (props: AuroraLayoutProps) => {
    const { name, slug, category } = currentComponent();
    const guide = guideFor(category, slug);
    return Docs({
        ...props,
        meta: { ...props.meta, headings: [...(guide.meta.headings ?? []), ...(props.meta.headings ?? [])] },
        content: html`<div class="component-guide" data-aurora-content>
            <div class="component-heading">
                <span class="runes-kicker">${category}</span>
                <h1>${props.meta.title}</h1>
                <p>${props.meta.description}</p>
            </div>
            ${renderComponentHost({ name: 'Playground', client: true }, Playground, { name })} ${guide.content()}
            ${props.content}
        </div>`,
    });
};
