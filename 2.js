let p = parseInt(prompt());
let s = parseInt(prompt());

let curr = p;

for (let i = 0; i < 3; i++) {
    if (curr % 2 === 0) {
        curr = curr / 2 + s;
    } else {
        curr = curr * 3 - s;
    }
}

let result = "NO";

if (curr >= 100 && curr <= 999) {
    let mid = Math.floor(curr / 10) % 10;
    if (mid === s) result = "YES";
}

alert(result + ", " + curr);