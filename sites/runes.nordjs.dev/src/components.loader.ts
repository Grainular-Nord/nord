import type { AuroraContentLoader } from '@grainular/aurora';
import { componentPages } from './pages';
import { guideFor } from './descriptions';

const load: AuroraContentLoader = async () =>
    componentPages().map(({ slug, name, category }) => {
        const { meta, markdown } = guideFor(category, slug);
        // Aurora uses the loader data for the per-route llms.txt files.
        return {
            slug,
            meta: { title: meta.title, description: meta.description },
            data: { component: { name, slug, category, playground: meta.playground }, documentation: markdown },
        };
    });
export default load;
