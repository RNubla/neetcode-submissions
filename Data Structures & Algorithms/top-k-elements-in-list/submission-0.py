from collections import defaultdict
class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        group = defaultdict(int)

        for num in nums:
            group[num] = group[num] + 1
        
        values = sorted(group.items(), key=lambda item: item[1])[-k:]
        return [num for num, count in values]
        