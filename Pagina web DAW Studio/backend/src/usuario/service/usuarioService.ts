/*
metodos: 

crearUsuario
eliminarUsuario
actualizarUsuario
obtenerUsuarioPorId
obtenerTodosLosUsuarios
existeUsuario
restablecerContrasena
desactivarUsuario
reactivarUsuario
cambiarRolUsuario
actualizarAvatar

*/
import { Injectable } from "@nestjs/common";
import usuarioRepository from "../repository/usuarioRepository";


@Injectable()
export default class UsuarioService {

    constructor (private readonly repo: usuarioRepository) {}

    public async crearUsuario(usuario: any): Promise<any> {
        // Lógica para crear un usuario
    }

    public async eliminarUsuario(id: string): Promise<void> {
        // Lógica para eliminar un usuario
    }

    public async actualizarUsuario(id: string, usuario: any): Promise<any> {
        // Lógica para actualizar un usuario
    }

    public async obtenerUsuarioPorId(id: string): Promise<any> {
        // Lógica para obtener un usuario por su ID
    }

    public async obtenerTodosLosUsuarios(): Promise<any[]> {
        // Lógica para obtener todos los usuarios
    }

    public async existeUsuario(id: string): Promise<boolean> {
        // Lógica para verificar si un usuario existe
    }   

    public async restablecerContrasena(id: string, nuevaContrasena: string): Promise<void> {
        // Lógica para restablecer la contraseña de un usuario
    }   

    public async desactivarUsuario(id: string): Promise<void> {
        // Lógica para desactivar un usuario
    }

    public async reactivarUsuario(id: string): Promise<void> {
        // Lógica para reactivar un usuario
    }   

    public async cambiarRolUsuario(id: string, nuevoRol: string): Promise<void> {
        // Lógica para cambiar el rol de un usuario
    }

    public async actualizarAvatar(id: string, nuevoAvatar: string): Promise<void> {
        // Lógica para actualizar el avatar de un usuario
    }
}