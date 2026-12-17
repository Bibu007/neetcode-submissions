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
     * @param {number} val
     * @return {TreeNode}
     */
    insertIntoBST(root, val) {
        const originalRoot = root;
        const newNode = new TreeNode(val, null, null);

        if(!root){
            return newNode;
        }

        while(root){
            if(root.val < val){
                if(!root.right){
                    root.right = newNode;
                    return originalRoot;
                }
                else{
                    root = root.right;
                }
            }
            else{
                if(!root.left){
                    root.left = newNode;
                    return originalRoot;
                }
                else{
                    root = root.left;
                }
            }
        }
    }
}
