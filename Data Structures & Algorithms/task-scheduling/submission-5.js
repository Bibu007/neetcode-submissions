class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, n) {
        const freqMap = new Map();
        let time = 0;

        for(const task of tasks){
            if(!freqMap.has(task)){
                freqMap.set(task, 1);
            }
            else{
                freqMap.set(task,freqMap.get(task) + 1);
            }
        }

        const maxHeap = new MaxPriorityQueue();

        for(const key of freqMap.keys()){
            maxHeap.enqueue(freqMap.get(key));
        }

        const queue = [];

        while(!maxHeap.isEmpty() || queue.length > 0){
            time+=1;

            if(!maxHeap.isEmpty()){
                let freq = maxHeap.dequeue();
                if(freq - 1 !== 0){
                    queue.push([freq - 1, time + n]);
                }
            }

            if(queue.length > 0){
                for(const q of queue){
                if(q[1] === time){
                    maxHeap.enqueue(q[0]);
                    queue.shift();
                }
                }
            }
        }

        return time;
    }
}
