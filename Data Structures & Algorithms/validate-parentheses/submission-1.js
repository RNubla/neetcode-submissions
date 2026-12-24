class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = []
        const bracketPairs = {
            ')' : '(',
            '}' : '{',
            ']' : '[',
        }

        for(let i = 0; i < s.length; i++){
            const char = s[i]

            if(char === "(" || char === "{" || char === "["){
                stack.push(char)
            }else if(char === ")" || char === "}" || char === "]"){
                if(stack.length === 0 || stack[stack.length - 1] !== bracketPairs[char]){
                    return false
                }else{
                    stack.pop()
                }
            }

        }
    return stack.length === 0
    }

}
