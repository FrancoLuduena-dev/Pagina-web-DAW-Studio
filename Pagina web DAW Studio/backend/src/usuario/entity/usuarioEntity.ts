import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { rolUsuario } from '../enums/rolUsuario';
import { estadoUsuario } from '../enums/estadoUsuario';

@Entity('Usuario')
export default class Usuario {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column ({ type: 'varchar', length: 100 })
    nombreCompleto!: string;

    @Column({ type: 'varchar', length: 100, unique: true })
    nombreUsuario!: string;

    @Column({ type: 'varchar', length: 100, unique: true })
    correo!: string;

    @Column({ type: 'varchar', length: 100 })
    contrasenia!: string;

    @Column()
    fotoPerfil!: string;

    @Column({ type: 'enum', enum: rolUsuario, default: rolUsuario.USUARIO })
    rol!: string;

    @Column({ type: 'enum', enum: estadoUsuario, default: estadoUsuario.ACTIVO })
    estado!: string;
}