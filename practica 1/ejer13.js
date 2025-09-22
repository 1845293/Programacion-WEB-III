// Función original con promesa
function miPromesa(ruta) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (ruta === "archivo.txt") {
                resolve("Contenido del archivo");
            } else {
                reject("Archivo no encontrado");
            }
        }, 1000);
    });
}
function Callback(ruta, callback) {
    miPromesa(ruta)
        .then(resultado => callback(null, resultado))
        .catch(error => callback(error, null));
}
Callback("archivo.txt", (error, contenido) => {
    if (error) {
        console.error(error);
    } else {
        console.log(contenido);
    }
});