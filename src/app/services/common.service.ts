import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Paciente, Medico, Consultorio } from '../models/common.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  private baseUrl = environment.apiUrl;

  // Datos de prueba
  private pacientesPrueba: Paciente[] = [
    {
      id: 1,
      nombre: 'Juan',
      apellido: 'Pérez',
      email: 'juan.perez@email.com',
      telefono: '+1 234 567 8901',
      fechaNacimiento: '1990-05-15',
      genero: 'MASCULINO',
      direccion: 'Calle Principal 123, Ciudad',
      numeroDocumento: '12345678',
      tipoDocumento: 'DNI'
    },
    {
      id: 2,
      nombre: 'María',
      apellido: 'González',
      email: 'maria.gonzalez@email.com',
      telefono: '+1 234 567 8902',
      fechaNacimiento: '1985-09-22',
      genero: 'FEMENINO',
      direccion: 'Avenida Secundaria 456, Ciudad',
      numeroDocumento: '87654321',
      tipoDocumento: 'DNI'
    },
    {
      id: 3,
      nombre: 'Carlos',
      apellido: 'Rodríguez',
      email: 'carlos.rodriguez@email.com',
      telefono: '+1 234 567 8903',
      fechaNacimiento: '1975-12-10',
      genero: 'MASCULINO',
      direccion: 'Boulevard Central 789, Ciudad',
      numeroDocumento: '11223344',
      tipoDocumento: 'CEDULA'
    }
  ];

  private medicosPrueba: Medico[] = [
    {
      id: 1,
      nombre: 'Dr. Ana',
      apellido: 'Martínez',
      especialidad: 'Medicina General',
      email: 'ana.martinez@clinica.com',
      telefono: '+1 234 567 9001',
      numeroLicencia: 'MED-001',
      consultorioId: 1
    },
    {
      id: 2,
      nombre: 'Dr. Roberto',
      apellido: 'López',
      especialidad: 'Cardiología',
      email: 'roberto.lopez@clinica.com',
      telefono: '+1 234 567 9002',
      numeroLicencia: 'MED-002',
      consultorioId: 2
    }
  ];

  private consultoriosPrueba: Consultorio[] = [
    {
      id: 1,
      nombre: 'Consultorio A',
      ubicacion: 'Planta Baja - Sala 101',
      capacidad: 4,
      equipamiento: 'Básico - Camilla, escritorio, sillas'
    },
    {
      id: 2,
      nombre: 'Consultorio B',
      ubicacion: 'Primer Piso - Sala 201',
      capacidad: 6,
      equipamiento: 'Avanzado - Camilla eléctrica, monitor cardiaco'
    }
  ];

  constructor(private http: HttpClient) { }

  // Pacientes
  getAllPacientes(): Observable<Paciente[]> {
    return this.http.get<Paciente[]>(`${this.baseUrl}/pacientes`).pipe(
      catchError(() => {
        console.log('Backend no disponible, usando datos de prueba para pacientes');
        return of(this.pacientesPrueba);
      })
    );
  }

  getPacienteById(id: number): Observable<Paciente> {
    return this.http.get<Paciente>(`${this.baseUrl}/pacientes/${id}`).pipe(
      catchError(() => {
        const paciente = this.pacientesPrueba.find(p => p.id === id);
        return of(paciente || this.pacientesPrueba[0]);
      })
    );
  }

  createPaciente(paciente: Paciente): Observable<Paciente> {
    return this.http.post<Paciente>(`${this.baseUrl}/pacientes`, paciente).pipe(
      catchError(() => {
        const nuevoPaciente = {
          ...paciente,
          id: Math.max(...this.pacientesPrueba.map(p => p.id!)) + 1
        };
        this.pacientesPrueba.push(nuevoPaciente);
        return of(nuevoPaciente);
      })
    );
  }

  updatePaciente(id: number, paciente: Paciente): Observable<Paciente> {
    return this.http.put<Paciente>(`${this.baseUrl}/pacientes/${id}`, paciente).pipe(
      catchError(() => {
        const index = this.pacientesPrueba.findIndex(p => p.id === id);
        if (index !== -1) {
          this.pacientesPrueba[index] = { ...paciente, id };
          return of(this.pacientesPrueba[index]);
        }
        return of(paciente);
      })
    );
  }

  deletePaciente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/pacientes/${id}`).pipe(
      catchError(() => {
        const index = this.pacientesPrueba.findIndex(p => p.id === id);
        if (index !== -1) {
          this.pacientesPrueba.splice(index, 1);
        }
        return of(undefined);
      })
    );
  }

  // Médicos
  getAllMedicos(): Observable<Medico[]> {
    return this.http.get<Medico[]>(`${this.baseUrl}/medicos`).pipe(
      catchError(() => {
        console.log('Backend no disponible, usando datos de prueba para médicos');
        return of(this.medicosPrueba);
      })
    );
  }

  getMedicoById(id: number): Observable<Medico> {
    return this.http.get<Medico>(`${this.baseUrl}/medicos/${id}`).pipe(
      catchError(() => {
        const medico = this.medicosPrueba.find(m => m.id === id);
        return of(medico || this.medicosPrueba[0]);
      })
    );
  }

  createMedico(medico: Medico): Observable<Medico> {
    return this.http.post<Medico>(`${this.baseUrl}/medicos`, medico).pipe(
      catchError(() => {
        const nuevoMedico = {
          ...medico,
          id: Math.max(...this.medicosPrueba.map(m => m.id!)) + 1
        };
        this.medicosPrueba.push(nuevoMedico);
        return of(nuevoMedico);
      })
    );
  }

  updateMedico(id: number, medico: Medico): Observable<Medico> {
    return this.http.put<Medico>(`${this.baseUrl}/medicos/${id}`, medico).pipe(
      catchError(() => {
        const index = this.medicosPrueba.findIndex(m => m.id === id);
        if (index !== -1) {
          this.medicosPrueba[index] = { ...medico, id };
          return of(this.medicosPrueba[index]);
        }
        return of(medico);
      })
    );
  }

  deleteMedico(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/medicos/${id}`).pipe(
      catchError(() => {
        const index = this.medicosPrueba.findIndex(m => m.id === id);
        if (index !== -1) {
          this.medicosPrueba.splice(index, 1);
        }
        return of(undefined);
      })
    );
  }

  // Consultorios
  getAllConsultorios(): Observable<Consultorio[]> {
    return this.http.get<Consultorio[]>(`${this.baseUrl}/consultorios`).pipe(
      catchError(() => {
        console.log('Backend no disponible, usando datos de prueba para consultorios');
        return of(this.consultoriosPrueba);
      })
    );
  }

  getConsultorioById(id: number): Observable<Consultorio> {
    return this.http.get<Consultorio>(`${this.baseUrl}/consultorios/${id}`).pipe(
      catchError(() => {
        const consultorio = this.consultoriosPrueba.find(c => c.id === id);
        return of(consultorio || this.consultoriosPrueba[0]);
      })
    );
  }

  createConsultorio(consultorio: Consultorio): Observable<Consultorio> {
    return this.http.post<Consultorio>(`${this.baseUrl}/consultorios`, consultorio).pipe(
      catchError(() => {
        const nuevoConsultorio = {
          ...consultorio,
          id: Math.max(...this.consultoriosPrueba.map(c => c.id!)) + 1
        };
        this.consultoriosPrueba.push(nuevoConsultorio);
        return of(nuevoConsultorio);
      })
    );
  }

  updateConsultorio(id: number, consultorio: Consultorio): Observable<Consultorio> {
    return this.http.put<Consultorio>(`${this.baseUrl}/consultorios/${id}`, consultorio).pipe(
      catchError(() => {
        const index = this.consultoriosPrueba.findIndex(c => c.id === id);
        if (index !== -1) {
          this.consultoriosPrueba[index] = { ...consultorio, id };
          return of(this.consultoriosPrueba[index]);
        }
        return of(consultorio);
      })
    );
  }

  deleteConsultorio(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/consultorios/${id}`).pipe(
      catchError(() => {
        const index = this.consultoriosPrueba.findIndex(c => c.id === id);
        if (index !== -1) {
          this.consultoriosPrueba.splice(index, 1);
        }
        return of(undefined);
      })
    );
  }
}
