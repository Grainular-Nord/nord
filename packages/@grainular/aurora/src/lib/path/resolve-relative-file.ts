import { dirname, resolve } from 'node:path';

export const resolveRelativeFile = (fromFile: string, relativePath: string) => resolve(dirname(fromFile), relativePath);
