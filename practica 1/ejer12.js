async function searchEmail(email) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email === "usuario@ejemplo.com") {
                resolve({ id: 1, email: "usuario@ejemplo.com", nombre: 'Juan Pérez' });
            } else {
                reject("Usuario no encontrado");
            }
        }, 100);
    });
}
async function veriPassword(usuarioId, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (password === "password123") {
                resolve(true);
            } else {
                reject("Contraseña incorrecta");
            }
        }, 100);
    });
}
async function generarToken(usuarioId) {
    return new Promise(resolve => {
        setTimeout(() => resolve('token-jwt-12345'), 100);
    });
}
async function regisLogin(usuarioId, exito) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Intento de login ${exito ? 'éxitoso' : 'fallido'} para usuario ${usuarioId}`);
            resolve();
        }, 100);
    });
}

async function verificador(email, password) {
    try {
        const user = await searchEmail(email);
        
        const esValido = await veriPassword(user.id, password);
        
        const token = await generarToken(user.id);
        await regisLogin(user.id, true);

        return {
            usuario: user,
            token: token,
            mensaje: 'Login exitoso'
        };
        
    } catch (error) {
        console.error('Error en autenticación:', error);
        if (error === "Contraseña incorrecta") {
            try {
                const user = await searchEmail(email).catch(() => null);
                if (user) {
                    await regisLogin(user.id, false);
                }
            } catch (e) {
            }
        }
        throw error;
    }
}
verificador("usuario@ejemplo.com", "password123")
    .then(resultado => console.log(resultado))
    .catch(error => console.error(error));