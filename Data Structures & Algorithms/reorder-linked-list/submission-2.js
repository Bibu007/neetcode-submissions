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
     * @return {void}
     */
    reorderList(head) {
        let slow = head;
        let fast = head;
        const initialHead = head;

        while(fast && fast.next){
            slow = slow.next;
            fast = fast.next.next;    
        }

        let secondHead = this.reverseList(slow.next);
        slow.next = null;

        while(secondHead){
            let temp1 = head.next;
            let temp2 = secondHead.next;

            head.next = secondHead;
            secondHead.next = temp1;

            head = temp1;
            secondHead = temp2;
            
        }

        return initialHead;



        
    }

    reverseList(head){
        //let newHead = head;

        if(!head || !head.next){
            return head;
        }

        
            let newHead = this.reverseList(head.next);
            head.next.next = head;
        

        head.next = null;

        return newHead;
    }
}
