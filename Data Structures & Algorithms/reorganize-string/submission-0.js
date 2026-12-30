class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    reorganizeString(s) {
        const freqMap = new Map();
        let res = "";
        for(let i = 0; i < s.length; i++){
            if(!freqMap.has(s[i])){
                freqMap.set(s[i], 1);
            }
            else{
                freqMap.set(s[i], freqMap.get(s[i]) + 1)
            }
        }

        const queue = [];
        const maxHeap = new MaxPriorityQueue((item) => item[1]);

        for(const [key, value] of freqMap){
            maxHeap.enqueue([key, value]);
        }

        while(queue.length > 0 || !maxHeap.isEmpty()){
            if(maxHeap.isEmpty() && queue.length > 0){
                return "";
            }
            let temp = null;
            if(queue.length > 0){
                temp = queue.pop();
            }
            let entry = maxHeap.dequeue();
            entry[1] -= 1;
            res = res + entry[0];
            if(entry[1] !== 0){
                queue.push(entry);
            }
            if(temp){
                maxHeap.enqueue(temp);
            }
        }


        return res;

    }
}
