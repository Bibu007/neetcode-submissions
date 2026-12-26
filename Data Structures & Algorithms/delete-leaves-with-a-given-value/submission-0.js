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
     * @param {number} target
     * @return {TreeNode}
     */
    removeLeafNodes(root, target) {
        return this.dfs(root, target) ? null : root;
    }

    dfs(root, target){
        let left = false;
        let right = false;

            if(root.left){
                left = this.dfs(root.left, target);
            }

            if(root.right){
                right = this.dfs(root.right, target);
            }

            if(left){
                root.left = null;
            }

            if(right){
                root.right = null;
            }

            if(!root.left && !root.right && root.val === target){
                return true;
            }
            else{
                return false;
            }
        }
    }

