import { previews, type Name } from './playground/examples';

export const catalog = (Object.keys(previews) as Name[]).map((name) => ({
    name,
    slug: name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
    ...previews[name],
}));

export const navigation = [...new Set(catalog.map((entry) => entry.category))].map((label) => ({
    label,
    children: catalog
        .filter((entry) => entry.category === label)
        .map(({ name, slug }) => ({ label: name, path: '/' + slug })),
}));
