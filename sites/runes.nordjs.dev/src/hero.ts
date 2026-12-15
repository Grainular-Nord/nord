import { html, type PropsWithChildren } from '@grainular/nord';
import { button } from '@grainular/runes';

export default ({ children }: PropsWithChildren) =>
    html` <a class="runes-brand" href="/"><img src="/rune.svg" alt="" width="31" height="31" />Runes</a>
        <section class="runes-intro" data-runes-theme="runes">
            <div>
                <span class="runes-kicker">Nørd UI library</span>
                <h1>Runes</h1>
                <p>Build interfaces with ready-made components. Use the same behaviors in your own HTML.</p>
                <div class="runes-row">
                    <a href="/getting-started" ${button()}>Get started →</a>
                    <a href="/button" ${button({ variant: 'neutral', style: 'outline' })}>Browse components</a>
                </div>
            </div>
            ${children}
        </section>`;
