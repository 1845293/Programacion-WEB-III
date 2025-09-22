function Promesas(usuarioId) {
    return Usuario(usuarioId)
        .then(usuario => {
            if (!usuario) {
                throw new Error("Usuario no encontrado");
            }
            return obtenerPed(usuarioId)
                .then(pedidos => {
                    return calcular(pedidos)
                        .then(total => {
                            return enviarEmail(usuario.email, total)
                                .then(() => {
                                    return { usuario, pedidos, total };
                                });
                        });
                });
        })
        .catch(error => {
            console.error("Error en proceso:", error);
            throw error;
        });
}
async function AsyncAwait(usuarioId) {
    try {
        const usuario = await Usuario(usuarioId);
        
        if (!usuario) {
            throw new Error("Usuario no encontrado");
        }

        const pedidos = await obtenerPed(usuarioId);
        const total = await calcular(pedidos);
        await enviarEmail(usuario.email, total);

        return { usuario, pedidos, total };
        
    } catch (error) {
        console.error("Error en proceso:", error);
        throw error;
    }
}
async function Usuario(id) {
    return new Promise(resolve => {
        setTimeout(() => resolve({ id: 1, nombre: "Juan", email: "juan@email.com" }), 100);
    });
}

async function obtenerPed(usuarioId) {
    return new Promise(resolve => {
        setTimeout(() => resolve([{ monto: 100 }, { monto: 200 }]), 100);
    });
}

async function calcular(pedidos) {
    return new Promise(resolve => {
        setTimeout(() => resolve(pedidos.reduce((sum, pedido) => sum + pedido.monto, 0)), 100);
    });
}

async function enviarEmail(email, total) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Email enviado a ${email} con total: $${total}`);
            resolve();
        }, 100);
    });
}
Promesas(1)
    .then(resultado => console.log("Resultado promesas:", resultado))
    .catch(error => console.error("Error promesas:", error));
AsyncAwait(1)
    .then(resultado => console.log("Resultado async/await:", resultado))
    .catch(error => console.error("Error async/await:", error));