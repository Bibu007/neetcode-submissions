/**
 * // Definition for a QuadTree node.
 * class Node {
 *     constructor(val = false, isLeaf = false, topLeft = null, topRight = null, bottomLeft = null, bottomRight = null) {
 *         this.val = val;
 *         this.isLeaf = isLeaf;
 *         this.topLeft = topLeft;
 *         this.topRight = topRight;
 *         this.bottomLeft = bottomLeft;
 *         this.bottomRight = bottomRight;
 *     }
 * }
 */

class Solution {
    /**
     * @param {number[][]} grid
     * @return {Node}
     */
    construct(grid) {
        const start = [0, 0];
        const n = grid.length;

        return this.dfs(start, n, grid);
    }

    dfs(start, n, grid) {
        const node = new Node();
        node.val = grid[start[0]][start[1]] === 1 ? true: false;

        for (let i = start[0]; i < start[0] + n; i++) {
            for (let j = start[1]; j < start[1] + n; j++) {
                if (grid[i][j] !== grid[start[0]][start[1]]) {
                    node.topLeft = this.dfs([start[0], start[1]], n / 2, grid);
                    node.topRight = this.dfs([start[0], start[1] + n / 2], n / 2, grid);
                    node.bottomLeft = this.dfs([start[0] + n / 2, start[1]], n / 2, grid);
                    node.bottomRight = this.dfs([start[0] + n / 2, start[1] + n / 2], n / 2, grid);

                    return node;
                }
            }
        }
        node.isLeaf = true;
        return node;
    }
}
