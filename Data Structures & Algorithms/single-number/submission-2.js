class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums) {
        let result = 0
        for(const num of nums){
            result ^= num
            console.log({result})
        }

        return result
    }
}

/**
 * 7 - 0111
 * 6 - 0110
 * 6 - 0110
 * 7 - 0111
 * 8 - 1000
 *     1000     
 */