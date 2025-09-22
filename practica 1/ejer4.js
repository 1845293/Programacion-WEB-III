function miFuncion(arr) {
    let r = { mayor: 0, menor: 0 };
    let max=0;
    let men=arr[0];
    for (let n of arr) {
        if (n > max){
            max=n;
        }
        if (n < men){
            men=n;
        }
    }
    r.mayor = max;
    r.menor = men;
    return r;
}

let obj2 = miFuncion([3,1,5,4,2]);
console.log(obj2);
