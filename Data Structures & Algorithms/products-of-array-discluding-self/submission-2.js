class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let res = new Array(nums.length).fill(null)
        let leftArr = []
        let rightArr = []
        let beginningIndex = 0
        let endIndex = nums.length - 1
        for (let elem = 0; elem < nums.length; elem++) {
            leftArr = nums.slice(beginningIndex, elem)
            if (elem !== endIndex) {
                rightArr = nums.slice(elem + 1)
            }else{
                rightArr = []
            }
            const joinLAndR = leftArr.concat(rightArr)
            // res[elem] = joinLAndR
            res[elem] = joinLAndR.reduce((acc, curr) => acc * curr, 1)
        }
        console.log(res)
        return res
    }
}