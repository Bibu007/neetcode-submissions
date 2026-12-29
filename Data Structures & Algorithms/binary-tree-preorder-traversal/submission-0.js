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
     * @return {number[]}
     */
    preorderTraversal(root) {
        const number = [];

        this.dfs(root, number);

        return number;
    }

    dfs(root, number){
        if(!root){
            return null;
        }
        number.push(root.val);
        this.dfs(root.left, number);
        
        this.dfs(root.right, number);
    }
}
