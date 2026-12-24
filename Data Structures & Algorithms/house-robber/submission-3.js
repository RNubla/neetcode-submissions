class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        let rob = [0, 0]
        for (let house = 0; house <= nums.length - 1; house++) {
            const temp = Math.max(nums[house] + rob[0], rob[1])
            console.log(`house:${nums[house]}, rob[0]:${rob[0]}, rob[1]:${rob[1]}, temp:${temp}`)
            rob[0] = rob[1]
            rob[1] = temp
        }
        return rob[1]
    }

    // rob(nums) {
    //     let sumComparison = [0,0]
    //     for(let house = 0; house <= nums.length - 1 ; house++){
    //         if(house % 2 === 0){
    //             sumComparison[0] += nums[house]
    //         }
    //         if(house % 2 === 1){
    //             sumComparison[1] += nums[house]
    //         }
    //     }
    //     return Math.max(sumComparison[0], sumComparison[1])
    // }
}
