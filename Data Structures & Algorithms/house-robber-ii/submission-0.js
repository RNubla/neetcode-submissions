class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const n = nums.length
        if (n === 0) return 0

        if (n === 1) return nums[0]
        if (n === 2) return Math.max(nums[0], nums[1])

        const helper = (nums, start, end) => {
            let prev1 = 0
            let prev2 = 0

            for (let i = start; i <= end; i++) {
                let current = Math.max(nums[i] + prev2, prev1)
                prev2 = prev1
                prev1 = current
            }
            return prev1
        }

        const case1 = helper(nums, 0, n - 2)
        const case2 = helper(nums, 1, n - 1)

        return Math.max(case1, case2)


    }
}
