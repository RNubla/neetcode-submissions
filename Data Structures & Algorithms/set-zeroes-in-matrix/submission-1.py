class Solution:
    def setZeroes(self, matrix: List[List[int]]) -> None:
        rows = len(matrix)
        cols = len(matrix[0])
        zerosLoc = []

        

        for row in range(rows):
            for col in range(cols):
                if matrix[row][col] == 0:
                    zerosLoc.append([row, col])

        for [row, col] in zerosLoc:
            matrix[row] = [0 for x in matrix[row]]
            for localRow in range(rows):
                if not matrix[localRow][col] == 0:
                    matrix[localRow][col] = 0
                    
