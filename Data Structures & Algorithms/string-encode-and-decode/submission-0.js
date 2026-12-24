class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let result = ''
        for (const word of strs){
            result += `${word.length}#${word}`
        }
        return result
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let result = []
        let leftPointer = 0
        while (leftPointer < str.length){
            let rightPointer = leftPointer
            while(str[rightPointer] !== '#'){
                rightPointer++
            }
            let length = parseInt(str.substring(leftPointer, rightPointer), 10)
            leftPointer = rightPointer + 1
            rightPointer = leftPointer + length
            result.push(str.substring(leftPointer, rightPointer))
            leftPointer = rightPointer
        }
        return result
    }
}
