class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }

        const sMap = new Map<string, number>();

        for (const char of s) {
            if (sMap.has(char)) {
                const value = (sMap.get(char) ?? 0) + 1;
                sMap.set(char, value);
            } else {
                sMap.set(char, 1);
            }
        }
        for (const char of t) {
            if (sMap.has(char)) {
                const value = (sMap.get(char) ?? 0) - 1;
                sMap.set(char, value);
            } else {
                sMap.set(char, 1);
            }
        }

        if (Array.from(sMap.values()).every((val) => val === 0)) {
            return true;
        }

        return false;
    }
}
