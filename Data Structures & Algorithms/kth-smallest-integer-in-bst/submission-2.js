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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        const res = [0]
        const kArr = [k]
        this.dfs(root, kArr, res);
        return res[0];
    }

    dfs(root, k, res){
        if(!root){
            return;
        }
        this.dfs(root.left, k, res);
        k[0] -= 1;
        if(k[0] === 0){
            res[0] = root.val;
            return
        }
        this.dfs(root.right, k, res);

    }
}
