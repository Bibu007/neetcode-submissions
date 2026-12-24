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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
        const inMap = new Map();

        for(let i = 0; i < inorder.length; i++){
            inMap.set(inorder[i], i)
        }

        let preorderIndex = 0;

        const dfs = function(left, right){

            if(left > right){
                return null;
            }

            const value = preorder[preorderIndex];
            const mid = inMap.get(preorder[preorderIndex++]);

            const node = new TreeNode(value);

            node.left = dfs(left, mid - 1);
            node.right = dfs(mid + 1, right);

            return node;
        }

        return dfs(0, inorder.length - 1)
    }
}
