class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        count = 0
        currentMileMarker = 0
        tracker = {0:1}

        for idx, num in enumerate(nums):
            currentMileMarker += num

            needed = currentMileMarker - k

            if needed in tracker:
                count += tracker[needed]

            tracker[currentMileMarker] = tracker.get(currentMileMarker, 0) + 1

        return count
