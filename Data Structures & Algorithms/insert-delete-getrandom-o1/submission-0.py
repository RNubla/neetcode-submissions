from collections import defaultdict
import random
class RandomizedSet:

    def __init__(self):
        self.bucket = []
        self.bucketSet = {}
        

    def insert(self, val: int) -> bool:
        if val in self.bucketSet:
            return False
        
        self.bucketSet[val] = len(self.bucket)
        self.bucket.append(val)

        return True

    def remove(self, val: int) -> bool:
        if val not in self.bucketSet:
            return False
        idx = self.bucketSet[val]
        last_val = self.bucket[-1]

        self.bucket[idx] = last_val
        self.bucketSet[last_val] = idx

        self.bucket.pop()
        del self.bucketSet[val]

        return True

        

    def getRandom(self) -> int:
        return random.choice(self.bucket)

        


# Your RandomizedSet object will be instantiated and called as such:
# obj = RandomizedSet()
# param_1 = obj.insert(val)
# param_2 = obj.remove(val)
# param_3 = obj.getRandom()