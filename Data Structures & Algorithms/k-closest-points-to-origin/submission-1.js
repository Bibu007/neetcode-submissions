class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        const minHeap = new MinPriorityQueue((item) => item[1]);
        const res = [];

        for(const p of points){
            let dis = Math.sqrt(p[0]**2 + p[1]**2);
            const item = [p, dis];

            minHeap.enqueue(item);
        }

        for(let i = 0; i < k; i++){
            let item = minHeap.dequeue();
            res.push(item[0]);
        }

        return res;
    }
}
