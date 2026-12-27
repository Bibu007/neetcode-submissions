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
     * @param {number} key
     * @return {TreeNode}
     */
    deleteNode(root, key) {
        if(!root){
            return root;
        }
        if(root.val > key){
            root.left = this.deleteNode(root.left, key);
        }
        else if(root.val < key){
            root.right = this.deleteNode(root.right, key);
        }
        else{
            if(!root.right){
                return root.left;
            }
            if(!root.left){
                return root.right;
            }

            let cur = root.right;

            while(cur.left){
                cur = cur.left;
            }

            root.val = cur.val;

            root.right = this.deleteNode(root.right, root.val);
        }
        return root;
    }
}
