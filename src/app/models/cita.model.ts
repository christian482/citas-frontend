export interface Cita {
  id?: number;
  titulo: string;
  descripcion: string;
  fechaHora: string;
  duracion: number;
  estado: 'PENDIENTE' | 'CONFIRMADA' | 'CANCELADA' | 'COMPLETADA';
  pacienteId: number;
  medicoId: number;
  consultorioId?: number;
  fechaCreacion?: string;
  fechaActualizacion?: string;
}

export interface CreateCitaRequest {
  titulo: string;
  descripcion: string;
  fechaHora: string;
  duracion: number;
  pacienteId: number;
  medicoId: number;
  consultorioId?: number;
}

export interface UpdateCitaRequest {
  titulo?: string;
  descripcion?: string;
  fechaHora?: string;
  duracion?: number;
  estado?: 'PENDIENTE' | 'CONFIRMADA' | 'CANCELADA' | 'COMPLETADA';
  consultorioId?: number;
}
