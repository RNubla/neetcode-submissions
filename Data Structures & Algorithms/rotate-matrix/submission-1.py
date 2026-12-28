class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        n = len(matrix)

        # 1. Transpose the matrix across the main diagonal
        for row in range(n):
            for col in range(row + 1, n):
                temp = matrix[row][col]
                matrix[row][col] = matrix[col][row]
                matrix[col][row] = temp


        # 2. Reverse each row left-to-right
        for row in range(n):
            matrix[row].reverse()