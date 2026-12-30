class Solution {
    /**
     * @param {number[][]} trips
     * @param {number} capacity
     * @return {boolean}
     */
    carPooling(trips, capacity) {
        const kmMap = new Map();

        for(let i = 0; i < trips.length; i++){
            let pas = trips[i][0];
            let left = trips[i][1];
            let right = trips[i][2];

            for(let j = left; j < right; j++){
                if(!kmMap.has(j) && pas <= capacity){
                    kmMap.set(j, pas);
                }
                else{
                    if(kmMap.get(j) + pas > capacity){
                        return false;
                    }
                    else{
                        kmMap.set(j, kmMap.get(j) + pas)
                    }
                }
            }
        }
        return true;
    }
}
