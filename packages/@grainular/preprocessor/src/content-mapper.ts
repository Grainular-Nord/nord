/**
 * A TypeScript content mapper: a process which TypeScript starts, and asks for the
 * code it should see for a `.nord` file. It speaks JSON-RPC over stdio.
 */
import { mapContent } from './map-content.ts';

type Request = { id?: number | string; method: string; params: any };

const handlers: Record<string, (params: any) => unknown> = {
    initialize: () => ({ positionEncoding: 'utf-16', diagnosticSource: 'nord' }),
    openProject: () => ({}),
    closeProject: () => null,
    transform: ({ fileName, content }) => mapContent(fileName, content),
};

const send = (message: object) => {
    const body = JSON.stringify({ jsonrpc: '2.0', ...message });
    process.stdout.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
};

const handle = ({ id, method, params }: Request) => {
    if (id === undefined) return;

    const handler = handlers[method];
    if (!handler) return send({ id, error: { code: -32601, message: `Unknown method ${method}` } });

    try {
        send({ id, result: handler(params) });
    } catch (error) {
        send({ id, error: { code: -32603, message: String(error) } });
    }
};

let buffer = Buffer.alloc(0);
process.stdin.on('data', (data: Buffer) => {
    buffer = Buffer.concat([buffer, data]);

    while (true) {
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) return;

        const length = Number(/Content-Length: *(\d+)/i.exec(buffer.subarray(0, headerEnd).toString())?.[1]);
        const end = headerEnd + 4 + length;
        if (buffer.length < end) return;

        const request = JSON.parse(buffer.subarray(headerEnd + 4, end).toString()) as Request;
        buffer = buffer.subarray(end);
        handle(request);
    }
});
