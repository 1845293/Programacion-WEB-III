const c=(i)=>{
    return i+1
}
function dato(x, callback) {
    setTimeout(() => {
        callback(c(x));
    }, 1000);
}
dato(1, d1 => {
    console.log(d1); // 2
    dato(d1, d2 => {
        console.log(d2); // 3
        dato(d2, d3 => {
            console.log(d3); // 4
        });
    });
});