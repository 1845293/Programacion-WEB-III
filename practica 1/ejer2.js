function invertir(x){
    let y="";
    for(let i=x.length-1;i>-1;i--){
        y=y+x[i];
    }
    return y;
}
console.log(invertir("condensado"));