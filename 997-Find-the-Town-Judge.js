/**
 * @param {number} n
 * @param {number[][]} trust
 * @return {number}
 */
var findJudge = function(n, trust) {
    const trustScore = new Array(n + 1).fill(0);

    for (const [a, b] of trust) {
        trustScore[a]--;
        trustScore[b]++;
    }

    for (let person = 1; person <= n; person++) {
        if (trustScore[person] === n - 1) {
            return person;
        }
    }

    return -1;
};