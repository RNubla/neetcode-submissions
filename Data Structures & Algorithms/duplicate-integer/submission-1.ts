class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const seen = {}
        for(const n of nums){
            if(!seen[n]){
                seen[n] = 1
            }else{
                return true
            }
        }
        return false
    }
}
