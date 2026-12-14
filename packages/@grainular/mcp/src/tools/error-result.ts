import { textResult } from './text-result.ts';

export const errorResult = (text: string) => ({ ...textResult(text), isError: true });
