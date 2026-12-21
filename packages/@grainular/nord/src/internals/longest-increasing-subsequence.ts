/**
 * Finds the longest run of values that already ascend, and returns their
 * positions. Values don't have to be adjacent: `[3, 0, 1, 2]` keeps the
 * positions of `0, 1, 2`. Negative values are never part of the run.
 *
 * @param values
 */
export const longestIncreasingSubsequence = (values: readonly number[]): Set<number> => {
    // tails[n] is the position of the smallest value that can end a run of
    // length n + 1. The values behind it always ascend, so we can binary search.
    const tails: number[] = [];

    // For each position, the position that comes before it in its run
    const previous: number[] = [];

    for (const [position, value] of values.entries()) {
        if (value < 0) continue;

        // Find the longest run this value can extend
        let low = 0;
        let high = tails.length;
        while (low < high) {
            const middle = (low + high) >> 1;
            if (values[tails[middle]] < value) low = middle + 1;
            else high = middle;
        }

        previous[position] = tails[low - 1];
        tails[low] = position;
    }

    // Follow the links back from the end of the longest run
    const positions = new Set<number>();
    for (let position = tails.at(-1); position !== undefined; position = previous[position]) {
        positions.add(position);
    }

    return positions;
};
