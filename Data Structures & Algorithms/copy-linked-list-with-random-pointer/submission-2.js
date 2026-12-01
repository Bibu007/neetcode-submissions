// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        const copyList = new Map();
        copyList.set(null, null);

        return this.copyList(head, copyList);
    }

    copyList(head, copyList){
        if(head){
            const newNode = new Node(head.val, null, null);
            copyList.set(head, newNode);

            newNode.next = this.copyList(head.next, copyList);

            const copy = copyList.get(head);
            copy.random = copyList.get(head.random);
            return copy;
        }
        else{
            return null;
        }
    }


    
}
