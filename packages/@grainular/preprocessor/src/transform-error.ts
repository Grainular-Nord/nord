/** A syntax error in component tag markup, pointing into the original source. */
export class TransformError extends Error {
    constructor(
        message: string,
        readonly offset: number,
    ) {
        super(message);
        this.name = 'TransformError';
    }
}
