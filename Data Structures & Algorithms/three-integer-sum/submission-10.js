class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b)
        let res = []
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] > 0) break; // if elem is > 0 -> it means that its just positive numbers and you cannot add two positive numbers to equal 0
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let l = i + 1
            let r = nums.length - 1

            while(l < r){
                const sum = nums[i] + nums[l] + nums[r]
                if(sum > 0){
                    r--;
                }else if(sum < 0){
                    l++
                }else{
                    res.push([nums[i], nums[l], nums[r]])
                    l++
                    r--
                    while(l < r && nums[l] === nums[l - 1]){ // by doing this -> if current left pointer elemet is equal to previous element in nums -> we just need to increment left by 1 since that we've seen that element previously and did the calculations
                        l++
                    }
                }
            }
        }
        return res
    }
}
