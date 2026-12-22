import type { AuroraContentLoader } from '@grainular/aurora';
import { componentPages } from './pages';
import { guideFor } from './descriptions';
import { componentTokens } from './tokens';

const load: AuroraContentLoader = async () =>
    componentPages().map(({ slug, name, category }, _, pages) => {
        const { meta, markdown } = guideFor(category, slug);
        const tokens = componentTokens(
            slug,
            pages.map((page) => page.slug),
        );
        // Aurora uses the loader data for the per-route llms.txt files.
        return {
            slug,
            meta: { title: meta.title, description: meta.description },
            data: { component: { name, slug, category, playground: meta.playground, tokens }, documentation: markdown },
        };
    });
export default load;
