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
     * @return {TreeNode}
     */
    invertTree(root) {
        this.invertNode(root);
        return root;
    }

    invertNode(node){
        if(!node){
            return null;
        }
        let temp = node.left;
        node.left = node.right;
        node.right = temp;

        this.invertNode(node.left);
        this.invertNode(node.right)
    }
}
