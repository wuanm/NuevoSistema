// src/models/types.ts

export enum Role {
  DIRECTOR = 'DIRECTOR',
  MAESTRO = 'MAESTRO',
  ALUMNO = 'ALUMNO'
}

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  password?: string; // El ? es porque no siempre queremos enviar el password al frontend
  rol_id: number;
  rol_nombre: Role;
}

export interface Carrera {
  id: number;
  nombre: string;
}