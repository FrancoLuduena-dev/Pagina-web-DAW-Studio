import { Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

import Usuario from "../entity/usuarioEntity";
import { Repository } from "typeorm/repository/Repository.js";

/*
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

@Injectable()
export default class usuarioRepository {

    constructor(
        @InjectRepository(Usuario)
        private readonly repository: Repository<Usuario>,
    ) {}

    async crearUsuario(usuario: Usuario): Promise<Usuario> {
        return this.repository.save(usuario);
    }

    async eliminarUsuario(id: string): Promise<void> {
        await this.repository.delete(id);
    }

    async actualizarUsuario(id: string, usuario: Partial<Usuario>): Promise<Usuario> {
        await this.repository.update(id, usuario);
        return this.repository.findOneBy({ id });
    }

    async obtenerUsuarioPorId(id: string): Promise<Usuario | null> {
        return this.repository.findOneBy({ id });
    }

    async obtenerTodosLosUsuarios(): Promise<Usuario[]> {
        return this.repository.find();
    }

    async existeUsuario(id: string): Promise<boolean> {
        const count = await this.repository.count({ where: { id } });
        return count > 0;
    }

    async restablecerContrasena(id: string, nuevaContrasena: string): Promise<void> {
        await this.repository.update(id, { contrasenia: nuevaContrasena });
    }

    async desactivarUsuario(id: string): Promise<void> {
        await this.repository.update(id, { estado: 'BLOQUEADO' });
    }

    async reactivarUsuario(id: string): Promise<void> {
        await this.repository.update(id, { estado: 'ACTIVO' });
    }

    async cambiarRolUsuario(id: string, nuevoRol: string): Promise<void> {
        await this.repository.update(id, { rol: nuevoRol });
    }

    async actualizarAvatar(id: string, nuevoAvatar: string): Promise<void> {
        await this.repository.update(id, { fotoPerfil: nuevoAvatar });
    }

}