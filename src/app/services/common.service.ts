import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Paciente, Medico, Consultorio } from '../models/common.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {
    console.log('🔧 CommonService iniciado - Modo: SOLO BACKEND');
    console.log('📡 URL del backend:', this.baseUrl);
  }

  // === MÉDICOS ===
  getAllMedicos(): Observable<Medico[]> {
    const url = `${this.baseUrl}/Doctor`;
    console.log('🚀 [API] Obteniendo médicos desde:', url);
    
    return this.http.get<any[]>(url).pipe(
      tap(doctors => console.log('✅ Doctores obtenidos:', doctors)),
      map(doctors => doctors.map(doctor => this.mapDoctorToMedico(doctor))),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener médicos:', error);
        return of([]);
      })
    );
  }

  // === PACIENTES ===
  getAllPacientes(): Observable<Paciente[]> {
    const url = `${this.baseUrl}/Client`;
    console.log('🚀 [API] Obteniendo pacientes desde:', url);
    
    return this.http.get<any[]>(url).pipe(
      tap(clients => console.log('✅ Clientes obtenidos:', clients)),
      map(clients => clients.map(client => this.mapClientToPaciente(client))),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener pacientes:', error);
        return of([]);
      })
    );
  }

  // === CONSULTORIOS ===
  getAllConsultorios(): Observable<Consultorio[]> {
    const url = `${this.baseUrl}/Service`;
    console.log('🚀 [API] Obteniendo servicios desde:', url);
    
    return this.http.get<any[]>(url).pipe(
      tap(services => console.log('✅ Servicios obtenidos:', services)),
      map(services => services.map(service => this.mapServiceToConsultorio(service))),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener servicios:', error);
        return of([]);
      })
    );
  }

  // === CREATE METHODS ===
  createPaciente(paciente: Paciente): Observable<Paciente> {
    const url = `${this.baseUrl}/Client`;
    const createData = {
      name: `${paciente.nombre} ${paciente.apellido}`,
      phone: paciente.telefono,
      email: paciente.email,
      appointments: []
    };

    console.log('📝 [CREATE] Creando paciente:', createData);
    
    return this.http.post<any>(url, createData).pipe(
      tap(response => console.log('✅ Paciente creado:', response)),
      map(client => this.mapClientToPaciente(client)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear paciente:', error);
        throw error;
      })
    );
  }

  createMedico(medico: Medico): Observable<Medico> {
    const url = `${this.baseUrl}/Doctor`;
    const createData = {
      name: `${medico.nombre} ${medico.apellido}`,
      specialty: medico.especialidad,
      appointments: []
    };

    console.log('📝 [CREATE] Creando médico:', createData);
    
    return this.http.post<any>(url, createData).pipe(
      tap(response => console.log('✅ Médico creado:', response)),
      map(doctor => this.mapDoctorToMedico(doctor)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear médico:', error);
        throw error;
      })
    );
  }

  createConsultorio(consultorio: Consultorio): Observable<Consultorio> {
    const url = `${this.baseUrl}/Service`;
    const createData = {
      name: consultorio.nombre,
      businessId: 1
    };

    console.log('📝 [CREATE] Creando consultorio:', createData);
    
    return this.http.post<any>(url, createData).pipe(
      tap(response => console.log('✅ Consultorio creado:', response)),
      map(service => this.mapServiceToConsultorio(service)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear consultorio:', error);
        throw error;
      })
    );
  }

  // === UPDATE METHODS ===
  updatePaciente(id: number, paciente: Paciente): Observable<Paciente> {
    const url = `${this.baseUrl}/Client/${id}`;
    const updateData = {
      name: `${paciente.nombre} ${paciente.apellido}`,
      phone: paciente.telefono,
      email: paciente.email,
      appointments: []
    };

    console.log('🔄 [UPDATE] Actualizando paciente:', updateData);
    console.log('📡 URL:', url);
    
    return this.http.put<any>(url, updateData).pipe(
      tap(response => console.log('✅ Paciente actualizado:', response)),
      map(client => this.mapClientToPaciente(client)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al actualizar paciente:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          error: error.error,
          message: error.message
        });
        
        if (typeof error.error === 'string') {
          console.error('📄 Mensaje de error de la API:', error.error);
        }
        
        throw error;
      })
    );
  }

  updateMedico(id: number, medico: Medico): Observable<Medico> {
    const url = `${this.baseUrl}/Doctor/${id}`;
    const updateData = {
      name: `${medico.nombre} ${medico.apellido}`,
      specialty: medico.especialidad,
      appointments: []
    };

    console.log('🔄 [UPDATE] Actualizando médico:', updateData);
    console.log('📡 URL:', url);
    
    return this.http.put<any>(url, updateData).pipe(
      tap(response => console.log('✅ Médico actualizado:', response)),
      map(doctor => this.mapDoctorToMedico(doctor)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al actualizar médico:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          error: error.error,
          message: error.message
        });
        
        if (typeof error.error === 'string') {
          console.error('📄 Mensaje de error de la API:', error.error);
        }
        
        throw error;
      })
    );
  }

  updateConsultorio(id: number, consultorio: Consultorio): Observable<Consultorio> {
    const url = `${this.baseUrl}/Service/${id}`;
    const updateData = {
      name: consultorio.nombre,
      businessId: 1
    };

    console.log('🔄 [UPDATE] Actualizando consultorio:', updateData);
    console.log('📡 URL:', url);
    
    return this.http.put<any>(url, updateData).pipe(
      tap(response => console.log('✅ Consultorio actualizado:', response)),
      map(service => this.mapServiceToConsultorio(service)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al actualizar consultorio:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          error: error.error,
          message: error.message
        });
        
        if (typeof error.error === 'string') {
          console.error('📄 Mensaje de error de la API:', error.error);
        }
        
        throw error;
      })
    );
  }

  // === DELETE METHODS ===
  deletePaciente(id: number): Observable<void> {
    const url = `${this.baseUrl}/Client/${id}`;
    console.log('🗑️ [DELETE] Eliminando paciente con ID:', id);
    console.log('📡 URL:', url);
    
    return this.http.delete<void>(url).pipe(
      tap(() => console.log('✅ Paciente eliminado correctamente')),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al eliminar paciente:', error);
        throw error;
      })
    );
  }

  deleteMedico(id: number): Observable<void> {
    const url = `${this.baseUrl}/Doctor/${id}`;
    console.log('🗑️ [DELETE] Eliminando médico con ID:', id);
    console.log('📡 URL:', url);
    
    return this.http.delete<void>(url).pipe(
      tap(() => console.log('✅ Médico eliminado correctamente')),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al eliminar médico:', error);
        throw error;
      })
    );
  }

  deleteConsultorio(id: number): Observable<void> {
    const url = `${this.baseUrl}/Service/${id}`;
    console.log('🗑️ [DELETE] Eliminando consultorio con ID:', id);
    console.log('📡 URL:', url);
    
    return this.http.delete<void>(url).pipe(
      tap(() => console.log('✅ Consultorio eliminado correctamente')),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al eliminar consultorio:', error);
        throw error;
      })
    );
  }

  // === GET BY ID METHODS ===
  getPacienteById(id: number): Observable<Paciente> {
    const url = `${this.baseUrl}/Client/${id}`;
    console.log('🔍 [GET BY ID] Obteniendo paciente:', url);
    
    return this.http.get<any>(url).pipe(
      tap(client => console.log('✅ Paciente obtenido:', client)),
      map(client => this.mapClientToPaciente(client)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener paciente:', error);
        throw error;
      })
    );
  }

  getMedicoById(id: number): Observable<Medico> {
    const url = `${this.baseUrl}/Doctor/${id}`;
    console.log('🔍 [GET BY ID] Obteniendo médico:', url);
    
    return this.http.get<any>(url).pipe(
      tap(doctor => console.log('✅ Médico obtenido:', doctor)),
      map(doctor => this.mapDoctorToMedico(doctor)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener médico:', error);
        throw error;
      })
    );
  }

  getConsultorioById(id: number): Observable<Consultorio> {
    const url = `${this.baseUrl}/Service/${id}`;
    console.log('🔍 [GET BY ID] Obteniendo consultorio:', url);
    
    return this.http.get<any>(url).pipe(
      tap(service => console.log('✅ Consultorio obtenido:', service)),
      map(service => this.mapServiceToConsultorio(service)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener consultorio:', error);
        throw error;
      })
    );
  }

  // === CITAS (APPOINTMENTS) ===
  getAllCitas(): Observable<any[]> {
    const url = `${this.baseUrl}/Appointment`;
    console.log('🚀 [API] Obteniendo citas desde:', url);
    
    return this.http.get<any[]>(url).pipe(
      tap(appointments => console.log('✅ Citas obtenidas:', appointments)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener citas:', error);
        return of([]);
      })
    );
  }

  getCitaById(id: number): Observable<any> {
    const url = `${this.baseUrl}/Appointment/${id}`;
    console.log('🔍 [GET BY ID] Obteniendo cita:', url);
    
    return this.http.get<any>(url).pipe(
      tap(appointment => console.log('✅ Cita obtenida:', appointment)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener cita:', error);
        throw error;
      })
    );
  }

  createCita(cita: any): Observable<any> {
    const url = `${this.baseUrl}/Appointment`;
    
    console.log('📝 [CREATE] Creando cita:', cita);
    
    return this.http.post<any>(url, cita).pipe(
      tap(response => console.log('✅ Cita creada:', response)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear cita:', error);
        throw error;
      })
    );
  }

  updateCita(id: number, cita: any): Observable<any> {
    const url = `${this.baseUrl}/Appointment/${id}`;
    
    console.log('🔄 [UPDATE] Actualizando cita:', cita);
    console.log('📡 URL:', url);
    
    return this.http.put<any>(url, cita).pipe(
      tap(response => console.log('✅ Cita actualizada:', response)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al actualizar cita:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          error: error.error,
          message: error.message
        });
        
        if (typeof error.error === 'string') {
          console.error('📄 Mensaje de error de la API:', error.error);
        }
        
        throw error;
      })
    );
  }

  deleteCita(id: number): Observable<void> {
    const url = `${this.baseUrl}/Appointment/${id}`;
    console.log('🗑️ [DELETE] Eliminando cita con ID:', id);
    console.log('📡 URL:', url);
    
    return this.http.delete<void>(url).pipe(
      tap(() => console.log('✅ Cita eliminada correctamente')),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al eliminar cita:', error);
        throw error;
      })
    );
  }

  // === MÉTODOS ESPECÍFICOS DE CITAS ===

  // Obtener citas por cliente
  getCitasByClientId(clientId: number): Observable<any[]> {
    const url = `${this.baseUrl}/Appointment/client/${clientId}`;
    console.log('🔍 [BY CLIENT] Obteniendo citas del cliente:', url);
    
    return this.http.get<any[]>(url).pipe(
      tap(appointments => console.log('✅ Citas del cliente obtenidas:', appointments)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener citas del cliente:', error);
        return of([]);
      })
    );
  }

  // Obtener citas por médico
  getCitasByDoctorId(doctorId: number): Observable<any[]> {
    const url = `${this.baseUrl}/Appointment/doctor/${doctorId}`;
    console.log('🔍 [BY DOCTOR] Obteniendo citas del médico:', url);
    
    return this.http.get<any[]>(url).pipe(
      tap(appointments => console.log('✅ Citas del médico obtenidas:', appointments)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener citas del médico:', error);
        return of([]);
      })
    );
  }

  // Obtener citas por negocio
  getCitasByBusinessId(businessId: number): Observable<any[]> {
    const url = `${this.baseUrl}/Appointment/business/${businessId}`;
    console.log('🔍 [BY BUSINESS] Obteniendo citas del negocio:', url);
    
    return this.http.get<any[]>(url).pipe(
      tap(appointments => console.log('✅ Citas del negocio obtenidas:', appointments)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener citas del negocio:', error);
        return of([]);
      })
    );
  }

  // Obtener citas por fecha
  getCitasByDate(date: string): Observable<any[]> {
    const url = `${this.baseUrl}/Appointment/date/${date}`;
    console.log('🔍 [BY DATE] Obteniendo citas de la fecha:', url);
    
    return this.http.get<any[]>(url).pipe(
      tap(appointments => console.log('✅ Citas de la fecha obtenidas:', appointments)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener citas de la fecha:', error);
        return of([]);
      })
    );
  }

  // Reactivar cita
  reactivarCita(id: number): Observable<any> {
    const url = `${this.baseUrl}/Appointment/${id}/reactivate`;
    console.log('🔄 [REACTIVATE] Reactivando cita:', url);
    
    return this.http.post<any>(url, {}).pipe(
      tap(response => console.log('✅ Cita reactivada:', response)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al reactivar cita:', error);
        throw error;
      })
    );
  }

  // === MAPPERS ===
  private mapDoctorToMedico(doctor: any): Medico {
    const [nombre, ...apellidoParts] = doctor.name?.split(' ') || ['Dr.', ''];
    return {
      id: doctor.id,
      nombre: nombre || 'Dr.',
      apellido: apellidoParts.join(' ') || '',
      especialidad: doctor.specialty || '',
      email: `${doctor.name?.toLowerCase().replace(/\s+/g, '.')}@hospital.com`,
      telefono: '+1 234 567 9000',
      numeroLicencia: `MED-${doctor.id?.toString().padStart(3, '0')}`
    };
  }

  private mapClientToPaciente(client: any): Paciente {
    const [nombre, ...apellidoParts] = client.name?.split(' ') || ['', ''];
    return {
      id: client.id,
      nombre: nombre || '',
      apellido: apellidoParts.join(' ') || '',
      email: client.email || '',
      telefono: client.phone || '',
      fechaNacimiento: '1990-01-01',
      genero: 'OTRO',
      direccion: '',
      numeroDocumento: '',
      tipoDocumento: 'DNI'
    };
  }

  private mapServiceToConsultorio(service: any): Consultorio {
    return {
      id: service.id,
      nombre: service.name || '',
      ubicacion: `Consultorio ${service.id}`,
      capacidad: 5,
      equipamiento: 'Equipamiento básico'
    };
  }
}
