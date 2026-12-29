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
    postorderTraversal(root)  {
        const number = [];

        this.dfs(root, number);

        return number;
    }

    dfs(root, number){
        if(!root){
            return null;
        }
        
        this.dfs(root.left, number);
        
        this.dfs(root.right, number);

        number.push(root.val);
    }
}
