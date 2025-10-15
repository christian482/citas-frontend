import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Cita, CreateCitaRequest, UpdateCitaRequest } from '../models/cita.model';

// Interfaces exactas según el Swagger de tu API
interface Appointment {
  id?: number;
  date: string;
  serviceId: number;
  service?: Service | null;
  clientId: number;
  client?: Client | null;
  doctorId: number;
  doctor?: Doctor | null;
  businessId: number;
  business?: Business | null;
  isCancelled: boolean;
}

interface Service {
  id?: number;
  name: string | null;
  businessId: number;
  business?: Business | null;
}

interface Client {
  id?: number;
  name: string | null;
  phone: string | null;
  email: string | null;
}

interface Doctor {
  id?: number;
  name: string | null;
  specialty: string | null;
}

interface Business {
  id?: number;
  name: string | null;
  workingHours: string | null;
  workingDays: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class CitasService {
  private baseUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {
    console.log('🔧 CitasService inicializado - URL base:', this.baseUrl);
    console.log('🔧 Endpoints disponibles:');
    console.log('   - GET/POST /api/Appointment');
    console.log('   - DELETE /api/Appointment/{id}');
    console.log('   - GET/POST/PUT/DELETE /api/Doctor');
    console.log('   - GET/POST /api/Client');
    console.log('   - GET/POST /api/Service');
  }

  // ========================================
  // === MÉTODOS PARA CITAS ===
  // ========================================

  getCitas(): Observable<Cita[]> {
    const url = `${this.baseUrl}/Appointment`;
    console.log('🚀 Obteniendo citas desde:', url);

    return this.http.get<Appointment[]>(url).pipe(
      tap(appointments => {
        console.log('✅ Citas obtenidas del backend:', appointments);
        console.log(`📊 Total de citas: ${appointments.length}`);
      }),
      map(appointments => this.mapAppointmentsToCitas(appointments)),
      tap(citas => console.log('✅ Citas mapeadas:', citas)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener citas:', {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          url: error.url
        });
        console.log('⚠️ Usando datos de prueba para citas');
        return of(this.getMockCitas());
      })
    );
  }

  getCita(id: number): Observable<Cita> {
    console.log('🚀 Obteniendo cita por ID:', id);
    return this.getCitas().pipe(
      map(citas => {
        const cita = citas.find(c => c.id === id);
        if (!cita) {
          console.warn(`⚠️ Cita con ID ${id} no encontrada, usando datos de prueba`);
          return this.getMockCitas()[0];
        }
        return cita;
      })
    );
  }

  createCita(cita: CreateCitaRequest): Observable<Cita> {
    const url = `${this.baseUrl}/Appointment`;
    const appointmentData: Omit<Appointment, 'id'> = {
      date: cita.fechaHora,
      serviceId: cita.consultorioId || 1,
      service: null,
      clientId: cita.pacienteId,
      client: null,
      doctorId: cita.medicoId,
      doctor: null,
      businessId: 1,
      business: null,
      isCancelled: false
    };

    console.log('🚀 Creando cita en:', url, appointmentData);

    return this.http.post<Appointment>(url, appointmentData).pipe(
      tap(appointment => console.log('✅ Cita creada en backend:', appointment)),
      map(appointment => this.mapAppointmentToCita(appointment)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear cita:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        const newCita: Cita = {
          id: Date.now(),
          titulo: cita.titulo,
          descripcion: cita.descripcion,
          fechaHora: cita.fechaHora,
          duracion: cita.duracion,
          estado: 'PENDIENTE',
          pacienteId: cita.pacienteId,
          medicoId: cita.medicoId,
          consultorioId: cita.consultorioId,
          fechaCreacion: new Date().toISOString(),
          fechaActualizacion: new Date().toISOString()
        };
        console.log('⚠️ Simulando creación de cita:', newCita);
        return of(newCita);
      })
    );
  }

  updateCita(id: number, cita: UpdateCitaRequest): Observable<Cita> {
    console.warn('⚠️ PUT /api/Appointment/{id} no disponible en la API actual');
    const mockCitas = this.getMockCitas();
    const existingCita = mockCitas.find(c => c.id === id);
    const updatedCita: Cita = {
      ...existingCita!,
      ...cita,
      fechaActualizacion: new Date().toISOString()
    };
    console.log('⚠️ Simulando actualización de cita:', updatedCita);
    return of(updatedCita);
  }

  deleteCita(id: number): Observable<void> {
    const url = `${this.baseUrl}/Appointment/${id}`;
    console.log('🚀 Eliminando cita en:', url);

    return this.http.delete<void>(url).pipe(
      tap(() => console.log('✅ Cita eliminada:', id)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al eliminar cita:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        console.log('⚠️ Simulando eliminación de cita');
        return of(void 0);
      })
    );
  }

  // ========================================
  // === MÉTODOS PARA MÉDICOS (INTEGRADOS) ===
  // ========================================

  // Obtener todos los médicos
  getMedicos(): Observable<Doctor[]> {
    const url = `${this.baseUrl}/Doctor`;
    console.log('🚀 Obteniendo médicos desde:', url);

    return this.http.get<Doctor[]>(url).pipe(
      tap(doctors => {
        console.log('✅ Médicos obtenidos del backend:', doctors);
        console.log(`📊 Total de médicos: ${doctors.length}`);
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener médicos:', {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          url: error.url
        });
        console.log('⚠️ Usando datos de prueba para médicos');
        return of(this.getMockMedicos());
      })
    );
  }

  // Obtener un médico por ID
  getMedicoById(id: number): Observable<Doctor | null> {
    const url = `${this.baseUrl}/Doctor/${id}`;
    console.log('🚀 Obteniendo médico por ID desde:', url);

    return this.http.get<Doctor>(url).pipe(
      tap(doctor => console.log('✅ Médico obtenido:', doctor)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener médico por ID:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        console.log('⚠️ Buscando en datos de prueba...');
        const mockMedico = this.getMockMedicos().find(m => m.id === id);
        return of(mockMedico || null);
      })
    );
  }

  // Crear un nuevo médico
  createMedico(medico: Omit<Doctor, 'id'>): Observable<Doctor> {
    const url = `${this.baseUrl}/Doctor`;
    console.log('🚀 Creando médico en:', url, medico);

    return this.http.post<Doctor>(url, medico).pipe(
      tap(newDoctor => console.log('✅ Médico creado:', newDoctor)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear médico:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        const nuevoMedico: Doctor = {
          id: Date.now(),
          name: medico.name,
          specialty: medico.specialty
        };
        console.log('⚠️ Simulando creación de médico:', nuevoMedico);
        return of(nuevoMedico);
      })
    );
  }

  // Actualizar un médico existente
  updateMedico(id: number, medico: Partial<Doctor>): Observable<Doctor> {
    const url = `${this.baseUrl}/Doctor/${id}`;
    console.log('🚀 Actualizando médico en:', url, medico);

    return this.http.put<Doctor>(url, { ...medico, id }).pipe(
      tap(updatedDoctor => console.log('✅ Médico actualizado:', updatedDoctor)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al actualizar médico:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        const medicoActualizado: Doctor = {
          id,
          name: medico.name || 'Médico Actualizado',
          specialty: medico.specialty || 'Especialidad'
        };
        console.log('⚠️ Simulando actualización de médico:', medicoActualizado);
        return of(medicoActualizado);
      })
    );
  }

  // Eliminar un médico
  deleteMedico(id: number): Observable<void> {
    const url = `${this.baseUrl}/Doctor/${id}`;
    console.log('🚀 Eliminando médico en:', url);

    return this.http.delete<void>(url).pipe(
      tap(() => console.log('✅ Médico eliminado:', id)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al eliminar médico:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        console.log('⚠️ Simulando eliminación de médico');
        return of(void 0);
      })
    );
  }

  // Obtener médicos por especialidad
  getMedicosByEspecialidad(especialidad: string): Observable<Doctor[]> {
    console.log('🔍 Filtrando médicos por especialidad:', especialidad);
    return this.getMedicos().pipe(
      map(medicos => {
        const medicosFiltrados = medicos.filter(m => 
          m.specialty?.toLowerCase().includes(especialidad.toLowerCase())
        );
        console.log(`📊 Médicos encontrados para especialidad "${especialidad}":`, medicosFiltrados.length);
        return medicosFiltrados;
      })
    );
  }

  // ========================================
  // === MÉTODOS PARA PACIENTES ===
  // ========================================

  getPacientes(): Observable<Client[]> {
    const url = `${this.baseUrl}/Client`;
    console.log('🚀 Obteniendo pacientes desde:', url);

    return this.http.get<Client[]>(url).pipe(
      tap(clients => {
        console.log('✅ Pacientes obtenidos:', clients);
        console.log(`📊 Total de pacientes: ${clients.length}`);
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener pacientes:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        return of([]);
      })
    );
  }

  // ========================================
  // === MÉTODOS PARA SERVICIOS ===
  // ========================================

  getServicios(): Observable<Service[]> {
    const url = `${this.baseUrl}/Service`;
    console.log('🚀 Obteniendo servicios desde:', url);

    return this.http.get<Service[]>(url).pipe(
      tap(services => {
        console.log('✅ Servicios obtenidos:', services);
        console.log(`📊 Total de servicios: ${services.length}`);
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener servicios:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        return of([]);
      })
    );
  }

  // ========================================
  // === MÉTODOS DE MAPEO ===
  // ========================================

  private mapAppointmentToCita(appointment: Appointment): Cita {
    console.log('🔍 Mapeando cita individual:', appointment);

    return {
      id: appointment.id,
      titulo: appointment.service?.name || 'Cita médica',
      descripcion: `Cita con ${appointment.doctor?.name || 'Doctor no asignado'} - ${appointment.doctor?.specialty || 'Especialidad no especificada'}`,
      fechaHora: appointment.date,
      duracion: 30,
      estado: appointment.isCancelled ? 'CANCELADA' : 'CONFIRMADA',
      pacienteId: appointment.clientId,
      medicoId: appointment.doctorId,
      consultorioId: appointment.serviceId,
      fechaCreacion: appointment.date,
      fechaActualizacion: appointment.date
    };
  }

  private mapAppointmentsToCitas(appointments: Appointment[]): Cita[] {
    console.log('🔍 Mapeando lista de citas:', appointments.length, 'citas');

    return appointments.map((appointment, index) => {
      try {
        const cita = this.mapAppointmentToCita(appointment);
        console.log(`✅ Cita ${index + 1} mapeada correctamente:`, cita.titulo);
        return cita;
      } catch (error) {
        console.error(`❌ Error al mapear cita ${index + 1}:`, appointment, error);
        return null as any;
      }
    }).filter(cita => cita !== null);
  }

  // ========================================
  // === DATOS MOCK PARA FALLBACK ===
  // ========================================

  private getMockCitas(): Cita[] {
    const hoy = new Date();
    const manana = new Date(hoy);
    manana.setDate(hoy.getDate() + 1);

    return [
      {
        id: 1,
        titulo: 'Consulta Medicina General',
        descripcion: 'Revisión médica general y chequeo de rutina',
        fechaHora: manana.toISOString(),
        duracion: 30,
        estado: 'CONFIRMADA',
        pacienteId: 1,
        medicoId: 1,
        consultorioId: 1,
        fechaCreacion: hoy.toISOString(),
        fechaActualizacion: hoy.toISOString()
      },
      {
        id: 2,
        titulo: 'Seguimiento Cardiológico',
        descripcion: 'Control de presión arterial y electrocardiograma',
        fechaHora: manana.toISOString(),
        duracion: 45,
        estado: 'PENDIENTE',
        pacienteId: 2,
        medicoId: 2,
        consultorioId: 2,
        fechaCreacion: hoy.toISOString(),
        fechaActualizacion: hoy.toISOString()
      }
    ];
  }

  private getMockMedicos(): Doctor[] {
    return [
      {
        id: 1,
        name: 'Dr. Juan Carlos Pérez',
        specialty: 'Medicina General'
      },
      {
        id: 2,
        name: 'Dra. María González',
        specialty: 'Cardiología'
      },
      {
        id: 3,
        name: 'Dr. Roberto Martínez',
        specialty: 'Pediatría'
      },
      {
        id: 4,
        name: 'Dra. Ana López',
        specialty: 'Dermatología'
      },
      {
        id: 5,
        name: 'Dr. Carlos Rodríguez',
        specialty: 'Neurología'
      }
    ];
  }
}