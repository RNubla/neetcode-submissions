class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        count = 0
        currentSum = 0
        tracker = {0:1}

        for idx, num in enumerate(nums):
            currentSum += num

            needed = currentSum - k

            if needed in tracker:
                count += tracker[needed]

            tracker[currentSum] = tracker.get(currentSum, 0) + 1

        return count
