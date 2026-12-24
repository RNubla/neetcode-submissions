class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        /**
         * A = b * h
         */
        let left = 0
        let right = heights.length - 1

        let max = 0
        while(left < right){
            let minHeight = Math.min(heights[left], heights[right])
            let base = right - left
            let area = minHeight * base
            max = Math.max(max, area)
            if(heights[left] < heights[right]){
                left++
            }else{
                right--
            }
        }
        return max
    }
}
