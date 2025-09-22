function miFuncion(x) {
    const v = { a: 0, e: 0, i: 0, o: 0, u: 0 };
    for (let j = 0; j < x.length; j++) {
        let c = x[j].toLowerCase();
        if (v[c] !== undefined) {
            v[c]++;
        }
    }
    return v;
}

let obj = miFuncion("euforia");
console.log(obj);
