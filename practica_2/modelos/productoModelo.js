import {db} from '../config/db.js';

//1
//Crea un endpoint POST /categorias que permita registrar una nueva categoría
//enviando nombre y descripcion en el body de la petición.

export const insertaCategoria=async(categoria)=>{
    const{nombre,descripcion,fecha_alta,fecha_act}=categoria;
    const[resultado]=await db.query('INSERT INTO categorias(nombre,descripcion,fecha_alta,fecha_act) VALUES (?,?,?,?)',[nombre,descripcion,fecha_alta,fecha_act])
    console.log(resultado);
    return {id:resultado.insertId,...categoria};
}


//2
//Crea un endpoint GET /categorias que devuelva todas las categorías
//registradas en la base de datos.
export const obtCategorias= async()=>{
    const [resultado]=await db.query('SELECT*FROM categorias');
    return resultado;
};

//3
//Crea un endpoint GET /categorias/:id que devuelva la categoría con el ID
//especificado y además, incluya todos los productos que pertenecen a esa
//categoría.
export const Productos_de_Categoria = async (id) => {
    const [resultado] = await db.query(
        'SELECT P.id, P.nombre AS producto, P.precio, P.stock, C.nombre AS categoria FROM productos P JOIN categorias C ON P.categoria_id = C.id WHERE C.id = ?',[id]);
    return resultado;
};

//WHERE p.categoria_id = c.id


//4
//Crea un endpoint PUT /categorias/:id que permita actualizar todos los datos
//de la categoría con el ID especificado.
export const actualizaCategoriaId= async(id,categoria)=>{
    const {nombre,descripcion,fecha_alta,fecha_act}=categoria;
    await db.query('UPDATE categorias SET nombre=?,descripcion=?,fecha_alta=?,fecha_act=? WHERE id=?',[nombre,descripcion,fecha_alta,fecha_act,id]);
    return {id,...categoria};
};

//5
//Crea un endpoint DELETE /categorias/:id que elimine la categoría indicada
//y, al mismo tiempo, elimine automáticamente todos los productos que
//pertenecen a esa categoría.
export const elicategoria_conproddecat=async(id)=>{
    await db.query('DELETE FROM categorias WHERE id=?',[id]);
    await db.query('DELETE FROM productos WHERE categoria_id=?',[id]);
    return id;
}





//6
//Crea un endpoint POST /productos que permita registrar un nuevo producto
//enviando nombre, precio, stock y categoria_id para asociarlo a una
//categoría existente.
export const adicionarProducto=async(producto)=>{
    const {nombre,precio,stock,categoria_id}=producto;
    const [resultado]=await db.query('INSERT INTO productos(nombre,precio,stock,categoria_id) VALUES (?,?,?,?)',[nombre,precio,stock,categoria_id])
    console.log(resultado)
    return {id:resultado.insertId,...producto}
}

//7
//Crea un endpoint GET /productos que devuelva todos los productos y muestre
//el nombre de la categoría a la que pertenece cada uno.
export const obtProductos=async()=>{
    const [resultado]=await db.query(`SELECT p.*, c.nombre AS categoria FROM productos p JOIN categorias c ON p.categoria_id = c.id`)
    return resultado
}

//8
//Crea un endpoint GET /productos/:id que devuelva la información de un
//producto por su ID, incluyendo el nombre de la categoría asociada.
export const categoria_de_Productos=async(id)=>{
    const [resultado]=await db.query('SELECT P.nombre AS producto,P.precio,P.stock,C.nombre AS categoria FROM productos P JOIN categorias C ON P.categoria_id = C.id WHERE P.id = ?',[id])
    return resultado
}

//9
//Crea un endpoint PUT /productos/:id que permita actualizar todos los datos
//de un producto, incluyendo la opción de cambiar la categoría a la que
//pertenece mediante categoria_id.
export const actualizaProducto=async(id,producto)=>{
    const{nombre,precio,stock,categoria_id}=producto;
    await db.query('UPDATE productos SET nombre=?,precio=?,stock=?,categoria_id=? WHERE id=?',[nombre,precio,stock,categoria_id,id])
    return {id,...producto}
}

//10
//Crea un endpoint PATCH /productos/:id/stock que permita incrementar o
//decrementar el stock de un producto enviando al body la cantidad que se
//desea sumar o restar.
export const variarstock=async(id,cantidad)=>{
    await db.query('UPDATE productos SET stock=stock+? WHERE id=?',[cantidad,id])
    return { message: 'Stock actualizado', id, cantidad };
}