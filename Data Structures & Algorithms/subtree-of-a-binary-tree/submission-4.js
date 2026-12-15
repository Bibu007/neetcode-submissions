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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        if (!root) return false;
        const left = this.isSubtree(root.left, subRoot);
        const right = this.isSubtree(root.right, subRoot);
        if (left || right || this.isSameTree(root, subRoot)) {
            return true;
        } else {
            return false;
        }
    }

    isSameTree(p, q) {
        return this.dfs(p, q);
    }

    dfs(p, q) {
        if (!p && !q) {
            return true;
        }
        if ((!p && q) || (p && !q) || p.val !== q.val) {
            return false;
        } else {
            const left = this.dfs(p.left, q.left);
            const right = this.dfs(p.right, q.right);

            if (left && right) {
                return true;
            } else {
                return false;
            }
        }
    }
}
