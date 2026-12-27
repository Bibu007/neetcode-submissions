/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        if(!head){
            return null;
        }
        return this.dfs(head, null);
    }

    dfs(root, next){
        
        if(root.next === null){
            root.next = next;
            return root;
        }

        const newNode = this.dfs(root.next, root);
        root.next = next;
        return newNode;

    }
}
