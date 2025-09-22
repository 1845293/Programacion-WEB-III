function miFuncion(x) {
    let txt = x;
    let y="";
    for(let i=x.length-1;i>-1;i--){
        y=y+x[i];
    }
    if(txt===y){
        return true;
    }
    else{
        return false;
    }
}

console.log(miFuncion("oruro")); // true
console.log(miFuncion("hola"));  // false
