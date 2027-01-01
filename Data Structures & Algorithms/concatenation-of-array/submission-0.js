class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const res = [...nums];

        for(let i = 0; i < nums.length; i++){
            res.push(nums[i]);
        }

        return res;
    }
}
