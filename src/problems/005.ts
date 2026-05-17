function longestPalindrome(s: string): string {
    const l:number = s.length;
    if (l == 0) {
        return '';
    }

    const dp: boolean[][] = Array.from({ length: l }, () => new Array(l).fill(false));


    for(let i = 0;i<l;i++) dp[i][i] = true;

    for (let i = 1;i<l;i++) {
        if (s.charAt(i-1) === s.charAt(i)) {
            dp[i-1][i] = true;
        }
    }

    for (let len = 2;len<=l;len++) {
        for (let i = 0;i+len<l;i++) {
            if (s.charAt(i) == s.charAt(i+len) && dp[i+1][i+len-1]) {
                dp[i][i+len] = true;
            }
        }
    }

    let st = 0;
    let ed = 0;
    let res = s.charAt(0);
    for (let i = 0;i<l;i++) {
        for (let j = i+1;j<l;j++) {
            if (dp[i][j] && j-i > ed - st) {
                res = s.slice(i,j+1);
                ed = j;
                st = i;
            }
        }
    }

    return res;
};

console.log(longestPalindrome("ccc"))