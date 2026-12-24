/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {TreeNode}
     */
    invertTree(root){
        if(root !== null){
            const node = new TreeNode(root.val)
            node.right = this.invertTree(root.left)
            node.left = this.invertTree(root.right)
            return node
        }
        else{ return null}
    }
    // invertTree(root) {
    //     if(root !== null){
    //         // const node = new TreeNode(root.val)
    //         this.swap(root.left, root.right)
    //         this.invertTree(root.left)
    //         this.invertTree(root.right)
    //         return root
    //     }else{
    //         return null
    //     }
    // }

    swap(leftNode, rightNode){
        const temp = rightNode
        rightNode = leftNode
        leftNode = temp
    }
    // preorder(rootNode){
    //     if(rootNode !== null){
            
    //     }
    // }
}
