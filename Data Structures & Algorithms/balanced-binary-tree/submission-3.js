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
    isBalanced(root) {
        if(!root){
            return true;
        }
        const left = this.balance(root.left);
        const right = this.balance(root.right);

        if(left === -1 || right === -1 || Math.abs(left - right) > 1){
            return false;
        }
        else{
            return true;
        }
    }

    balance(root){
        if(!root){
            return 0;
        }

        const left = this.balance(root.left);
        const right = this.balance(root.right);

        if(Math.abs(left - right) <= 1 && left !== -1 && right !== -1){
            return (1 + Math.max(left, right));
        }
        else{
            return -1;
        }
    }
}
