import type { AuroraLayoutProps } from '@grainular/aurora';
import { Docs, renderComponentHost } from '@grainular/aurora/runtime';
import { html } from '@grainular/nord';
import { guideFor } from '../descriptions';
import { currentComponent } from '../guide';
import Playground from '../playground';
import { galleryRows } from '../playground/preview';
import { TokenTable, tokensHeading } from '../token-table';

export default (props: AuroraLayoutProps) => {
    const { name, slug, category, playground, tokens } = currentComponent();
    const guide = guideFor(category, slug);
    const gallery = playground && galleryRows(playground);
    return Docs({
        ...props,
        meta: {
            ...props.meta,
            headings: [
                ...(guide.meta.headings ?? []),
                ...(tokens.length ? [tokensHeading] : []),
                ...(gallery ? (props.meta.headings ?? []) : []),
            ],
        },
        content: html`<div class="component-guide" data-aurora-content>
            <div class="component-heading">
                <span class="runes-kicker">${category}</span>
                <h1>${props.meta.title}</h1>
                <p>${props.meta.description}</p>
            </div>
            ${playground ? renderComponentHost({ name: 'Playground', client: true }, Playground, { name, playground }) : null}
            ${guide.content()} ${tokens.length ? TokenTable(tokens) : null} ${gallery ? props.content : null}
        </div>`,
    });
};
