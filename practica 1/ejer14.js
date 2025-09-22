function Callback(ruta, callback) {
    setTimeout(() => {
        if (ruta === "archivo.txt") {
            callback(null, "Contenido del archivo");
        } else {
            callback("Archivo no encontrado", null);
        }
    }, 1000);
}
function miPromesa(ruta) {
    return new Promise((resolve, reject) => {
        Callback(ruta, (error, contenido) => {
            if (error) {
                reject(error);
            } else {
                resolve(contenido);
            }
        });
    });
}
miPromesa("archio.txt")
    .then(contenido => console.log("Contenido:", contenido))
    .catch(error => console.error("Error:", error));