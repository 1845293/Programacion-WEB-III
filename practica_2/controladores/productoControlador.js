import {insertaCategoria,obtCategorias,Productos_de_Categoria,actualizaCategoriaId,elicategoria_conproddecat,adicionarProducto,obtProductos,categoria_de_Productos,actualizaProducto,variarstock} from "../modelos/productoModelo.js";
//1
export const insertaCat=async (req,res)=>{
    try {
        const resultado=await insertaCategoria(req.body)
        res.status(201).json(resultado)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
//2
export const obtCat=async(req,res)=>{
    try {
        const resultado=await obtCategorias()
        res.json(resultado)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
//3
export const prod_de_cat=async(req,res)=>{
    try {
        const resultado=await Productos_de_Categoria(req.params.id)
        res.json(resultado)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
//4
export const actualizaCat_Id=async (req,res)=>{
    try {
        const resultado=await actualizaCategoriaId(req.params.id,req.body)
        res.json(resultado)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
//5
export const elicategoria_conprod=async (req,res)=>{
    try{
        await elicategoria_conproddecat(req.params.id)
        res.json({message:'categoria eliminada con sus respectivos productos'})
    }catch(error){
        res.status(500).json({error:error.message})
    }
}
//6
export const adicionarProd=async (req,res)=>{
    try{
        const resultado=await adicionarProducto(req.body)
        res.status(201).json(resultado)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}
//7
export const obtProd=async (req,res)=>{
    try {
        const resultado=await obtProductos()
        res.json(resultado)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
//8
export const categoria_de_Prod=async (req,res)=>{
    try {
        const resultado=await categoria_de_Productos(req.params.id)
        res.json(resultado)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
//9
export const actualizaProd=async(req,res)=>{
    try {
        const resultado=await actualizaProducto(req.params.id,req.body)
        res.json(resultado)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
//10
export const variar=async (req,res)=>{
    try {
        const {cantidad}=req.body
        const resultado=await variarstock(req.params.id,cantidad)
        res.json(resultado)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
