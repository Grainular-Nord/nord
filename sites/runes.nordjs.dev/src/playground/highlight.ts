import { html } from '@grainular/nord';
import { createCssVariablesTheme, createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import taggedHtml from 'shiki/langs/es-tag-html.mjs';

const highlighter = await createHighlighterCore({
    engine: createJavaScriptRegexEngine(),
    themes: [createCssVariablesTheme({ name: 'aurora', variablePrefix: '--aurora-syntax-' })],
    langs: [taggedHtml],
});

export function highlight(source: string) {
    const lines = highlighter.codeToTokensBase(source, { lang: 'ts', theme: 'aurora' });
    return html`${lines.map(
        (tokens, index) =>
            html`${index ? '\n' : ''}${tokens.map(
                ({ color, content }) => html`<span style="color: ${color}">${content}</span>`,
            )}`,
    )}`;
}
