class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numsKV = nums.reduce((acc, curr, index) => {
            const comp = target - curr
            if (Object.hasOwn(acc.kv, comp)) {
                acc.res = [index, acc.kv[comp]]
            }
            acc.kv[curr] = index
            // console.log({ acc })
            return acc
        }, { kv: {}, res: [] })

        return numsKV.res

    }
}
