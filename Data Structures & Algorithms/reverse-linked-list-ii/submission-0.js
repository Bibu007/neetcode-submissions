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
     * @param {number} left
     * @param {number} right
     * @return {ListNode}
     */
    reverseBetween(head, left, right) {
        const dummy = new ListNode();
        dummy.next = head;

        let prev = dummy;
        let cur = head;
        let pos = 1;

        while(pos < left){
            cur = cur.next;
            prev = prev.next;
            pos+=1;
        }

        let count = right - left + 1;
        let tprev = null;
        let shead = cur;

        while(count > 0){
            let temp = cur.next;
            cur.next = tprev;
            tprev = cur;
            cur = temp;
            count -= 1;
        }

        let tail = cur;
        prev.next = tprev;
        shead.next = tail;

        return dummy.next;
    }
}
