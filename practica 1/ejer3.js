function miFuncion(arr) {
    let r = { pares: [], impares: [] };
    for (let n of arr) {
        if (n % 2 === 0) r.pares.push(n);
        else r.impares.push(n);
    }
    return r;
}

let ob = miFuncion([1,2,3,4,5]);
console.log(ob);
