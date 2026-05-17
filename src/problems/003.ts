

function lengthOfLongestSubstring(s: string): number {
    if (s.length <= 1) {
        return s.length;
    }

    let res = 1;

    let mem = new Map<string,number>();

    let st = 0;
    for (let ed = 0;ed<s.length;ed++) {
        while(ed > st && mem.get(s.charAt(ed))! > 0) {
            const cnt = mem.get(s.charAt(st));
            mem.set(s.charAt(st), 0);
            st+=1;
        }

        if (ed-st+1 > res) {
            res = ed-st+1;
        }

        mem.set(s.charAt(ed),1);
    }

    return res;
};


const r = lengthOfLongestSubstring("abcabcbb");
console.log(r);

