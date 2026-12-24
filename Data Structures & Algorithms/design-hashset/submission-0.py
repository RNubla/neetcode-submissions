class MyHashSet:

    def __init__(self):
        self.size = 10000
        self.bucket = [[] for _ in range(self.size)]
        

    def add(self, key: int) -> None:
        index = key % self.size
        if key in self.bucket[index]:
            return
        self.bucket[index].append(key)

    def remove(self, key: int) -> None:
        index = key % self.size
        if key in self.bucket[index]:
            self.bucket[index].remove(key)
        return
        

    def contains(self, key: int) -> bool:
        index = key % self.size
        exist = key in self.bucket[index]
        return exist
        


# Your MyHashSet object will be instantiated and called as such:
# obj = MyHashSet()
# obj.add(key)
# obj.remove(key)
# param_3 = obj.contains(key)