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
     * @return {number[][]}
     */
    levelOrder(root) {
        if (!root) return [];

        const buffer = [root];
        const sol = [];
        let head = 0;

    
        while (head < buffer.length) {
            let temp = [];
            let len = buffer.length - head;

            for (let i = 0; i < len; i++) {
                const node = buffer[head++];
                temp.push(node.val);

                if(node.left) buffer.push(node.left);
                if(node.right) buffer.push(node.right);
            }

            sol.push(temp);
        }
        return sol;
    }
}
