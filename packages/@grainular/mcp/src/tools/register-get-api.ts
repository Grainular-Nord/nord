import type { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod';
import { describeExport } from '../api/describe-export.ts';
import { findTypes } from '../api/find-types.ts';
import { parseExports } from '../api/parse-exports.ts';
import { errorResult } from './error-result.ts';
import { textResult } from './text-result.ts';
import { READ_ONLY } from './tool.constants.ts';

export const registerGetApi = (server: McpServer, root: string) =>
    server.registerTool(
        'get_api',
        {
            title: 'Get Nørd API signatures',
            description:
                "Return the type signature and doc comment of an export, read from the project's installed package. " +
                'Omit the name to list all exports.',
            inputSchema: z.object({
                name: z.string().optional().describe('Export name, e.g. "$each"'),
                // The pattern also keeps the lookup from reaching outside `node_modules/@grainular`.
                package: z
                    .string()
                    .regex(/^@grainular\/[a-z-]+$/)
                    .default('@grainular/nord')
                    .describe('A @grainular package'),
            }),
            annotations: READ_ONLY,
        },
        async ({ name, package: packageName }) => {
            const installed = await findTypes(root, packageName);
            if (!installed) {
                return errorResult(
                    `No types for ${packageName} found from ${root}. Install it, or start the server with --root <project>.`,
                );
            }

            const { source, version } = installed;
            const exports = parseExports(source);
            const header = `${packageName}@${version}`;
            const available = [...exports.keys()].sort().join(', ');
            if (!name) return textResult(`${header} exports: ${available}`);

            const local = exports.get(name);
            const description = local && describeExport({ source, local });
            if (!description) return errorResult(`${header} has no export "${name}". Exports: ${available}`);

            const alias = local === name ? '' : ` (declared as ${local})`;
            return textResult(`// ${header}: ${name}${alias}\n\n${description}`);
        },
    );
