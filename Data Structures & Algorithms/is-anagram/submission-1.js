class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false

        let originalString = [...s]

        for(const char of t){
            if(originalString.includes(char)){
                let index = originalString.indexOf(char)
                originalString.splice(index, 1)
            }
        }
        if(originalString.length > 0){
            return false
        }
        return true
    }
}
