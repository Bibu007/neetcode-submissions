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
    rob(root) {
        const cache = new Map();
        cache.set(null, 0);
        return this.dfs(root, cache);
    }

    dfs(root, cache){
        if(!root){
            return 0;
        }
        if(cache.has(root)){
            return cache.get(root);
        }
        let res = root.val;
        if(root.left){
            res += this.dfs(root.left.left, cache) + this.dfs(root.left.right, cache);
        }
        if(root.right){
            res += this.dfs(root.right.left, cache) + this.dfs(root.right.right, cache);
        }
        
        res = Math.max(res, this.dfs(root.left, cache) + this.dfs(root.right, cache))

        cache.set(root, res);
        return res;
    }
}
