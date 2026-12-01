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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        return this.add(l1, l2, 0);
    }

    add(l1, l2, carry) {
        if (!l1 && !l2 && carry === 0) {
            return null;
        }
        let sum = 0;
        let digit = 0;

        if (l1) {
            sum += l1.val;
        }

        if (l2) {
            sum += l2.val;
        }

        sum += carry;

        if (sum > 9) {
            digit = sum - 10;
            carry = 1;
        } else {
            digit = sum;
            carry = 0;
        }

        const newNode = new ListNode(digit, null);

        const nextL1 = l1 ? l1.next : null;
        const nextL2 = l2 ? l2.next : null;

        newNode.next = this.add(nextL1, nextL2, carry);

        return newNode;
    }
}
