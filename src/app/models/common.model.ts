export interface Paciente {
  id?: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  fechaNacimiento: string;
  genero: 'MASCULINO' | 'FEMENINO' | 'OTRO';
  direccion?: string;
  numeroDocumento?: string;
  tipoDocumento?: string;
}

export interface Medico {
  id?: number;
  nombre: string;
  apellido: string;
  especialidad: string;
  email: string;
  telefono: string;
  numeroLicencia?: string;
  consultorioId?: number;
}

export interface Consultorio {
  id?: number;
  nombre: string;
  ubicacion: string;
  capacidad?: number;
  equipamiento?: string;
}
