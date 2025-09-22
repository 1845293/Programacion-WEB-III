function sumaAsync(x) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(x + 2), 1000
        });
    });
}
sumaAsync(5)
    .then((res) => sumaAsync(res))
    .then((res) => sumaAsync(res))
    .then((res) => sumaAsync(res))
    .then((res) => {
        console.log(res);
    });

