/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root) {
        let max = -Infinity;
        let count = [0];
        this.dfs(root, max, count);
        return count[0];
    }

    dfs(node, max, count) {
        if (node.val >= max) {
            count[0] += 1;
            max = node.val;
        }

        if (node.left) this.dfs(node.left, max, count);
        if (node.right) this.dfs(node.right, max, count);
    }
}
