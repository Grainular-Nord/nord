import type { AuroraContentLoader } from '@grainular/aurora';
import { catalog } from './catalog';
import { guideFor } from './descriptions';

const load: AuroraContentLoader = async () =>
    catalog.map(({ slug, name, category }) => {
        const { meta, markdown } = guideFor(category, slug);
        // Aurora uses the loader data for the per-route llms.txt files.
        return {
            slug,
            meta: { title: meta.title, description: meta.description },
            data: { component: name, documentation: markdown },
        };
    });
export default load;
