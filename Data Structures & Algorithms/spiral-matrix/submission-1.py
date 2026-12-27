from typing import List

class Solution:
    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:
        top_row = 0
        bottom_row = len(matrix) - 1
        left_col = 0
        right_col = len(matrix[0]) - 1

        spiral_elements = []

        while left_col <= right_col and top_row <= bottom_row:
            # 1. Traverse left -> right along the top boundary
            for col in range(left_col, right_col + 1):
                spiral_elements.append(matrix[top_row][col])
            top_row += 1

            # 2. Traverse top -> bottom along the right boundary
            for row in range(top_row, bottom_row + 1):
                spiral_elements.append(matrix[row][right_col])
            right_col -= 1

            # Stop early if all rows or columns have already been visited
            if not (left_col <= right_col and top_row <= bottom_row):
                break

            # 3. Traverse right -> left along the bottom boundary
            for col in range(right_col, left_col - 1, -1):
                spiral_elements.append(matrix[bottom_row][col])
            bottom_row -= 1

            # 4. Traverse bottom -> top along the left boundary
            for row in range(bottom_row, top_row - 1, -1):
                spiral_elements.append(matrix[row][left_col])
            left_col += 1

        return spiral_elements
