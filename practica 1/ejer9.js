const promesa = new Promise((resolve) => {
    setTimeout(() => {
        resolve("hola mundo");
    }, 3000);
});

promesa.then(msg =>{
    console.log(msg)
});
