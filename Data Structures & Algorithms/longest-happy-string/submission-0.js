class Solution {
    /**
     * @param {number} a
     * @param {number} b
     * @param {number} c
     * @return {string}
     */
    longestDiverseString(a, b, c) {
        const maxHeap = new MaxPriorityQueue((item) => item[1]);
        let res = "";
 

        if(a){maxHeap.enqueue(["a", a])};
        if(b){maxHeap.enqueue(["b", b])};
        if(c){maxHeap.enqueue(["c", c])};


        while(!maxHeap.isEmpty()){
            let opt1 = maxHeap.dequeue();
            if(res.length >= 2 && res[res.length - 1] === opt1[0] && res[res.length - 2] === opt1[0]){
                if(maxHeap.isEmpty()){
                    return res;
                }
                let opt2 = maxHeap.dequeue();
                res += opt2[0];
                opt2[1] -= 1;
                if(opt2[1]){
                    maxHeap.enqueue(opt2);
                }
                maxHeap.enqueue(opt1);
            }
            else{
                res += opt1[0];
                opt1[1] -= 1;
                if(opt1[1]){
                    maxHeap.enqueue(opt1);
                }
            }
        }
        return res;
    }
}
