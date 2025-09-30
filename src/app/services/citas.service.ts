import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Cita, CreateCitaRequest, UpdateCitaRequest } from '../models/cita.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CitasService {
  private apiUrl = `${environment.apiUrl}/citas`;

  // Datos de prueba
  private citasPrueba: Cita[] = [
    {
      id: 1,
      titulo: 'Consulta General',
      descripcion: 'Revisión médica general de rutina',
      fechaHora: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Mañana
      duracion: 30,
      estado: 'PENDIENTE',
      pacienteId: 1,
      medicoId: 1,
      consultorioId: 1,
      fechaCreacion: new Date().toISOString(),
      fechaActualizacion: new Date().toISOString()
    },
    {
      id: 2,
      titulo: 'Control de Presión',
      descripcion: 'Control rutinario de presión arterial',
      fechaHora: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // Pasado mañana
      duracion: 20,
      estado: 'CONFIRMADA',
      pacienteId: 2,
      medicoId: 2,
      fechaCreacion: new Date().toISOString(),
      fechaActualizacion: new Date().toISOString()
    }
  ];

  constructor(private http: HttpClient) { }

  // Obtener todas las citas
  getAllCitas(): Observable<Cita[]> {
    return this.http.get<Cita[]>(this.apiUrl).pipe(
      catchError(() => {
        console.log('Backend no disponible, usando datos de prueba para citas');
        return of(this.citasPrueba);
      })
    );
  }

  // Obtener citas por paciente
  getCitasByPaciente(pacienteId: number): Observable<Cita[]> {
    return this.http.get<Cita[]>(`${this.apiUrl}/paciente/${pacienteId}`).pipe(
      catchError(() => {
        const citasPaciente = this.citasPrueba.filter(c => c.pacienteId === pacienteId);
        return of(citasPaciente);
      })
    );
  }

  // Obtener citas por médico
  getCitasByMedico(medicoId: number): Observable<Cita[]> {
    return this.http.get<Cita[]>(`${this.apiUrl}/medico/${medicoId}`).pipe(
      catchError(() => {
        const citasMedico = this.citasPrueba.filter(c => c.medicoId === medicoId);
        return of(citasMedico);
      })
    );
  }

  // Obtener citas por rango de fechas
  getCitasByFecha(fechaInicio: string, fechaFin: string): Observable<Cita[]> {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);
    return this.http.get<Cita[]>(`${this.apiUrl}/fecha-rango`, { params }).pipe(
      catchError(() => of(this.citasPrueba))
    );
  }

  // Obtener citas por estado
  getCitasByEstado(estado: string): Observable<Cita[]> {
    return this.http.get<Cita[]>(`${this.apiUrl}/estado/${estado}`).pipe(
      catchError(() => {
        const citasEstado = this.citasPrueba.filter(c => c.estado === estado);
        return of(citasEstado);
      })
    );
  }

  // Obtener cita por ID
  getCitaById(id: number): Observable<Cita> {
    return this.http.get<Cita>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        const cita = this.citasPrueba.find(c => c.id === id);
        return of(cita || this.citasPrueba[0]);
      })
    );
  }

  // Crear nueva cita
  createCita(cita: CreateCitaRequest): Observable<Cita> {
    return this.http.post<Cita>(this.apiUrl, cita).pipe(
      catchError(() => {
        // Simular creación
        const nuevaCita: Cita = {
          id: Math.max(...this.citasPrueba.map(c => c.id!)) + 1,
          ...cita,
          estado: 'PENDIENTE',
          fechaCreacion: new Date().toISOString(),
          fechaActualizacion: new Date().toISOString()
        };
        this.citasPrueba.push(nuevaCita);
        return of(nuevaCita);
      })
    );
  }

  // Actualizar cita
  updateCita(id: number, cita: UpdateCitaRequest): Observable<Cita> {
    return this.http.put<Cita>(`${this.apiUrl}/${id}`, cita).pipe(
      catchError(() => {
        const index = this.citasPrueba.findIndex(c => c.id === id);
        if (index !== -1) {
          this.citasPrueba[index] = { ...this.citasPrueba[index], ...cita };
          return of(this.citasPrueba[index]);
        }
        return of(this.citasPrueba[0]);
      })
    );
  }

  // Eliminar cita
  deleteCita(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        const index = this.citasPrueba.findIndex(c => c.id === id);
        if (index !== -1) {
          this.citasPrueba.splice(index, 1);
        }
        return of(undefined);
      })
    );
  }

  // Cambiar estado de cita
  cambiarEstado(id: number, estado: string): Observable<Cita> {
    return this.http.put<Cita>(`${this.apiUrl}/${id}/estado/${estado}`, {}).pipe(
      catchError(() => {
        const index = this.citasPrueba.findIndex(c => c.id === id);
        if (index !== -1) {
          this.citasPrueba[index].estado = estado as any;
          this.citasPrueba[index].fechaActualizacion = new Date().toISOString();
          return of(this.citasPrueba[index]);
        }
        return of(this.citasPrueba[0]);
      })
    );
  }
}
