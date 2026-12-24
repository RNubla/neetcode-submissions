class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        let rob1 = 0
        let rob2 = 0

        // [rob1, rob2, n, n+1, n+2]
        /*
        n = 1
        temp = max(1 + 0, 0) = 1
        rob1 = 0
        rob2 = 1

        n = 1
        temp = max(1+0, 1) = 1
        rob1 = 1
        rob2 = 1

        n = 3
        temp = max(3+1, 1) = 4
        rob1 = 1
        rob2 = 4

        n = 3
        temp = max(3 + 1, 4) = 4
        rob1 = 4
        rob2 = 4

        return rob2 = 4
        */
        for(const n of nums){
            let temp = Math.max(n + rob1, rob2)
            rob1 = rob2
            rob2 = temp
        }
        return rob2
    }
}
