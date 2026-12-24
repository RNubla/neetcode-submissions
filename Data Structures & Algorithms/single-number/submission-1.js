class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums) {
        const seen = {}
        for(const num of nums){
            if(seen[num]){
                seen[num] += 1
            }else{
                seen[num] = 1
            }
        }

        for(const [key, value] of Object.entries(seen)){
            if(value === 1){
                return key
            }
        }
    }
}
