class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n){
        if(n <= 1){
            return 1
        }
        return this.climbStairs(n - 1) + this.climbStairs(n - 2)
    }
    // climbStairs(n) {
    //     if(n <= 2) return 2
    //     let left = 0
    //     let right = 1
    //     let sum = 0

    //     for(let i = 0; i < n; i++){
    //         sum = left + right
    //         left = right
    //         right = sum
    //         n--
    //     }
    //     return sum

    // }
}
