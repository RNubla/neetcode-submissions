class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        const maxIndex = prices.length - 1
        let minPrice = prices[0]
        return prices.reduce((acc, curr, index) => {
            console.log({ acc, curr, index, minPrice })
            if (index < maxIndex) {
                minPrice = Math.min(minPrice, curr)
                const tomorrowPrice = prices[index + 1]

                if (minPrice > tomorrowPrice) {
                    return acc
                }
                if (minPrice < tomorrowPrice) {
                    return Math.max(acc, tomorrowPrice - minPrice)

                }
            }
            return acc
        }, 0)
    }
}
