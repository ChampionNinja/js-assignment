let N = parseInt(prompt());
let K = parseInt(prompt());

function isPalindrome(num) {
    let s = num.toString();
    return s === s.split('').reverse().join('');
}

let ans = -1;

for (let X = 0; X <= 100000; X++) {
    let val = N + X;
    if (val % K === 0 && isPalindrome(val)) {
        ans = X;
        break;
    }
}

alert(ans);