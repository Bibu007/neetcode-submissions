class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        if(stones.length === 1){
            return stones[0];
        }

        const maxHeap = new MaxPriorityQueue();

        for(const s of stones){
            maxHeap.enqueue(s);
        }

        

        while(maxHeap.size() > 1){
            let stone1 = maxHeap.dequeue();
            let stone2 = maxHeap.dequeue();

            let dif = stone1 - stone2;

            
                maxHeap.enqueue(dif);
            

            console.log(maxHeap);
        }

        return maxHeap.front();
    }
}
