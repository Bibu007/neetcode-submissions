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
    diameterOfBinaryTree(root) {
        const max = [0];

        this.diameter(root, max);

        return max[0];
    }

    diameter(root, max){
        if(!root){
            return 0;
        }
        const left = this.diameter(root.left, max);
        const right = this.diameter(root.right, max);

        if(left + right > max[0]){
            max[0] = left + right;
        }

        return 1 + Math.max(left, right);
    }
}
