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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {

        let count = 0;
        let prev = null;
        let curr = null;
        const originalHead = head;

        while(head){
            count += 1;

            if(count >= n + 1){
                prev = curr;
            }

            if(count === n){
                curr = originalHead
            }

            if(count > n){
                curr = curr.next;
            }

            head = head.next;
        }

        if(!prev){
            if(curr.next){
                return curr.next;
            }
            else{
                return null
            }
        }
        else{
            prev.next = curr.next;
        }

        return originalHead;
    }
}
