import { renderToString } from '@grainular/nord';

export const render = (component: Parameters<typeof renderToString>[0]) => {
    const host = document.createElement('div');
    host.innerHTML = renderToString(component);
    return host;
};
