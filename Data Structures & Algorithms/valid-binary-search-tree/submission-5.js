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
     * @return {boolean}
     */
    isValidBST(root) {
        return this.dfs(root, -Infinity, Infinity) >= 0;
    }

    dfs(root, lower, upper){
        if(!root){
            return 0;
        }
        if(root.val > lower && root.val < upper){
            const left = this.dfs(root.left, lower, root.val);
            const right = this.dfs(root.right, root.val, upper);

            if(left >= 0 && right >= 0){
                return 1;
            }
            else{
                return -1;
            }
        }
        else{
            return -1;
        }
    }
}
