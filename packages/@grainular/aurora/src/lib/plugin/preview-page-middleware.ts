import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { Connect, PreviewServer } from 'vite';
import { stripBasePath } from '../path/strip-base-path';

const isFile = (path: string) =>
    stat(path)
        .then((entry) => entry.isFile())
        .catch(() => false);

export const previewPageMiddleware = ({ config }: PreviewServer, base: string) => {
    const output = resolve(config.root, config.build.outDir);
    const notFoundFile = resolve(output, '404.html');

    const servePage: Connect.NextHandleFunction = async (request, response, next) => {
        const url = new URL(request.url ?? '/', 'http://localhost');
        const requestPath = stripBasePath(url.pathname, base);
        const pagePath = `${requestPath.replace(/\/$/, '')}/index.html`;

        if (await isFile(resolve(output, `.${pagePath}`))) {
            const prefix =
                requestPath === '/'
                    ? url.pathname.replace(/\/$/, '')
                    : url.pathname.slice(0, url.pathname.length - requestPath.length);
            url.pathname = `${prefix}${pagePath}`;
            request.url = `${url.pathname}${url.search}`;
            return next();
        }

        if (await isFile(resolve(output, requestPath.slice(1)))) return next();

        if (!request.headers.accept?.includes('text/html')) return next();

        try {
            const html = await readFile(notFoundFile, 'utf8');
            response.statusCode = 404;
            response.setHeader('content-type', 'text/html; charset=utf-8');
            response.end(request.method === 'HEAD' ? undefined : html);
        } catch (error) {
            next(error);
        }
    };

    return servePage;
};
