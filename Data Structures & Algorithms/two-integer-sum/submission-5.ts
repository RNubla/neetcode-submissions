class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const seen = new Map<number, number>()

        for(let i = 0; i < nums.length; i++){
            const compliment = target - nums[i]
            if(!seen.has(nums[i])){
                seen.set(compliment, i)
            }else{
                return [i, (seen.get(nums[i]))]
            }
        }
    }
}
