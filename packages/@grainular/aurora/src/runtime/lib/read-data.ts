import { getPageData } from './page-data';

type StandardSchema<Output> = {
    readonly '~standard': {
        readonly validate: (
            value: unknown,
        ) =>
            | { readonly value: Output; readonly issues?: undefined }
            | { readonly issues: ReadonlyArray<{ readonly message: string }> }
            | PromiseLike<unknown>;
    };
};

export const readData = <Output>(key: string, schema: StandardSchema<Output>) => {
    const { data, path } = getPageData();
    if (!Object.hasOwn(data, key)) throw new Error(`Page ${path} has no data for key "${key}".`);

    const result = schema['~standard'].validate(data[key]);
    if ('then' in result) throw new Error(`Page ${path} requires a synchronous schema for "${key}".`);
    if (result.issues) {
        throw new Error(
            `Invalid data for "${key}" on page ${path}: ${result.issues.map(({ message }) => message).join(', ')}`,
        );
    }
    return result.value;
};
