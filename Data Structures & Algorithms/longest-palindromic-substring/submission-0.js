class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        // Preprocess the string to handle even length palindromes
    const t = '#' + s.split('').join('#') + '#';
    const n = t.length;
    const p = new Array(n).fill(0);
    let center = 0, right = 0;
    let maxLen = 0, start = 0;

    for (let i = 0; i < n; i++) {
        let mirror = 2 * center - i;

        if (i < right) {
            p[i] = Math.min(right - i, p[mirror]);
        }

        let a = i + (1 + p[i]);
        let b = i - (1 + p[i]);

        while (a < n && b >= 0 && t.charAt(a) === t.charAt(b)) {
            p[i]++;
            a++;
            b--;
        }

        if (i + p[i] > right) {
            center = i;
            right = i + p[i];
        }

        if (p[i] > maxLen) {
            maxLen = p[i];
            start = (i - maxLen) / 2;
        }
    }

    return s.substring(start, start + maxLen);

    }
}
