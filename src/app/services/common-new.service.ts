import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Paciente, Medico, Consultorio } from '../models/common.model';
import { environment } from '../../environments/environment';

// Interfaces exactas según el Swagger de tu API
interface Doctor {
  id?: number;
  name: string | null;
  specialty: string | null;
  appointments?: Appointment[] | null;
}

interface Client {
  id?: number;
  name: string | null;
  phone: string | null;
  email: string | null;
  appointments?: Appointment[] | null;
}

interface Service {
  id?: number;
  name: string | null;
  businessId: number;
  business?: Business | null;
}

interface Business {
  id?: number;
  name: string | null;
  workingHours: string | null;
  workingDays: string | null;
  services?: Service[] | null;
}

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

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {
    console.log('🔧 CommonService ACTUALIZADO - URL:', this.baseUrl);
    console.log('🔧 Endpoints disponibles:');
    console.log('   - GET/POST /api/Client');
    console.log('   - GET/POST /api/Doctor');
    console.log('   - GET/POST /api/Service');
    console.log('   - GET/POST /api/Appointment');
    console.log('   - DELETE /api/Appointment/{id}');
  }

  // === PACIENTES (API: /api/Client) ===
  getAllPacientes(): Observable<Paciente[]> {
    const url = `${this.baseUrl}/Client`;
    console.log('🚀 Obteniendo clientes desde:', url);
    
    return this.http.get<Client[]>(url).pipe(
      tap(clients => {
        console.log('✅ Clientes obtenidos del backend:', clients);
        console.log(`📊 Total de clientes: ${clients.length}`);
      }),
      map(clients => clients.map(client => this.mapClientToPaciente(client))),
      tap(pacientes => console.log('✅ Pacientes mapeados:', pacientes)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener clientes:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          message: error.message
        });
        console.log('⚠️ Usando datos de prueba para pacientes');
        return of(this.getPacientesPrueba());
      })
    );
  }

  getPacienteById(id: number): Observable<Paciente> {
    return this.getAllPacientes().pipe(
      map(pacientes => {
        const paciente = pacientes.find(p => p.id === id);
        if (!paciente) {
          console.warn(`⚠️ Paciente con ID ${id} no encontrado, usando datos de prueba`);
          return this.getPacientesPrueba()[0];
        }
        return paciente;
      })
    );
  }

  createPaciente(paciente: Paciente): Observable<Paciente> {
    const clientData: Omit<Client, 'id'> = {
      name: `${paciente.nombre} ${paciente.apellido}`,
      phone: paciente.telefono,
      email: paciente.email,
      appointments: null
    };

    const url = `${this.baseUrl}/Client`;
    console.log('🚀 Creando cliente en:', url, clientData);

    return this.http.post<Client>(url, clientData).pipe(
      tap(client => console.log('✅ Cliente creado:', client)),
      map(client => this.mapClientToPaciente(client)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear cliente:', error);
        // Simular creación exitosa para desarrollo
        const nuevoPaciente: Paciente = {
          ...paciente,
          id: Date.now()
        };
        console.log('⚠️ Simulando creación de paciente:', nuevoPaciente);
        return of(nuevoPaciente);
      })
    );
  }

  updatePaciente(id: number, paciente: Paciente): Observable<Paciente> {
    console.warn('⚠️ PUT /api/Client/{id} no disponible en la API actual');
    return of({ ...paciente, id });
  }

  deletePaciente(id: number): Observable<void> {
    console.warn('⚠️ DELETE /api/Client/{id} no disponible en la API actual');
    return of(void 0);
  }

  // === MÉDICOS (API: /api/Doctor) ===
  getAllMedicos(): Observable<Medico[]> {
    const url = `${this.baseUrl}/Doctor`;
    console.log('🚀 Obteniendo doctores desde:', url);
    
    return this.http.get<Doctor[]>(url).pipe(
      tap(doctors => {
        console.log('✅ Doctores obtenidos del backend:', doctors);
        console.log(`📊 Total de doctores: ${doctors.length}`);
      }),
      map(doctors => doctors.map(doctor => this.mapDoctorToMedico(doctor))),
      tap(medicos => console.log('✅ Médicos mapeados:', medicos)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener doctores:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          message: error.message
        });
        console.log('⚠️ Usando datos de prueba para médicos');
        return of(this.getMedicosPrueba());
      })
    );
  }

  getMedicoById(id: number): Observable<Medico> {
    return this.getAllMedicos().pipe(
      map(medicos => {
        const medico = medicos.find(m => m.id === id);
        if (!medico) {
          console.warn(`⚠️ Médico con ID ${id} no encontrado, usando datos de prueba`);
          return this.getMedicosPrueba()[0];
        }
        return medico;
      })
    );
  }

  createMedico(medico: Medico): Observable<Medico> {
    const doctorData: Omit<Doctor, 'id'> = {
      name: `${medico.nombre} ${medico.apellido}`,
      specialty: medico.especialidad,
      appointments: null
    };

    const url = `${this.baseUrl}/Doctor`;
    console.log('🚀 Creando doctor en:', url, doctorData);

    return this.http.post<Doctor>(url, doctorData).pipe(
      tap(doctor => console.log('✅ Doctor creado:', doctor)),
      map(doctor => this.mapDoctorToMedico(doctor)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear doctor:', error);
        const nuevoMedico: Medico = {
          ...medico,
          id: Date.now()
        };
        console.log('⚠️ Simulando creación de médico:', nuevoMedico);
        return of(nuevoMedico);
      })
    );
  }

  updateMedico(id: number, medico: Medico): Observable<Medico> {
    console.warn('⚠️ PUT /api/Doctor/{id} no disponible en la API actual');
    return of({ ...medico, id });
  }

  deleteMedico(id: number): Observable<void> {
    console.warn('⚠️ DELETE /api/Doctor/{id} no disponible en la API actual');
    return of(void 0);
  }

  // === CONSULTORIOS/SERVICIOS (API: /api/Service) ===
  getAllConsultorios(): Observable<Consultorio[]> {
    const url = `${this.baseUrl}/Service`;
    console.log('🚀 Obteniendo servicios desde:', url);
    
    return this.http.get<Service[]>(url).pipe(
      tap(services => {
        console.log('✅ Servicios obtenidos del backend:', services);
        console.log(`📊 Total de servicios: ${services.length}`);
      }),
      map(services => services.map(service => this.mapServiceToConsultorio(service))),
      tap(consultorios => console.log('✅ Consultorios mapeados:', consultorios)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al obtener servicios:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          message: error.message
        });
        console.log('⚠️ Usando datos de prueba para consultorios');
        return of(this.getConsultoriosPrueba());
      })
    );
  }

  getConsultorioById(id: number): Observable<Consultorio> {
    return this.getAllConsultorios().pipe(
      map(consultorios => {
        const consultorio = consultorios.find(c => c.id === id);
        if (!consultorio) {
          console.warn(`⚠️ Consultorio con ID ${id} no encontrado, usando datos de prueba`);
          return this.getConsultoriosPrueba()[0];
        }
        return consultorio;
      })
    );
  }

  createConsultorio(consultorio: Consultorio): Observable<Consultorio> {
    const serviceData: Omit<Service, 'id'> = {
      name: consultorio.nombre,
      businessId: 1, // Valor por defecto
      business: null
    };

    const url = `${this.baseUrl}/Service`;
    console.log('🚀 Creando servicio en:', url, serviceData);

    return this.http.post<Service>(url, serviceData).pipe(
      tap(service => console.log('✅ Servicio creado:', service)),
      map(service => this.mapServiceToConsultorio(service)),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error al crear servicio:', error);
        const nuevoConsultorio: Consultorio = {
          ...consultorio,
          id: Date.now()
        };
        console.log('⚠️ Simulando creación de consultorio:', nuevoConsultorio);
        return of(nuevoConsultorio);
      })
    );
  }

  updateConsultorio(id: number, consultorio: Consultorio): Observable<Consultorio> {
    console.warn('⚠️ PUT /api/Service/{id} no disponible en la API actual');
    return of({ ...consultorio, id });
  }

  deleteConsultorio(id: number): Observable<void> {
    console.warn('⚠️ DELETE /api/Service/{id} no disponible en la API actual');
    return of(void 0);
  }

  // === MAPPERS (Backend → Frontend) ===
  private mapClientToPaciente(client: Client): Paciente {
    const nombreCompleto = client.name || '';
    const [nombre, ...apellidoParts] = nombreCompleto.split(' ');
    
    return {
      id: client.id,
      nombre: nombre || '',
      apellido: apellidoParts.join(' ') || '',
      email: client.email || '',
      telefono: client.phone || '',
      fechaNacimiento: '1990-01-01', // Campo requerido por el frontend
      genero: 'NO_ESPECIFICADO',
      direccion: '',
      numeroDocumento: '',
      tipoDocumento: 'DNI'
    };
  }

  private mapDoctorToMedico(doctor: Doctor): Medico {
    const nombreCompleto = doctor.name || 'Dr. Desconocido';
    const [nombre, ...apellidoParts] = nombreCompleto.split(' ');
    
    return {
      id: doctor.id,
      nombre: nombre || 'Dr.',
      apellido: apellidoParts.join(' ') || '',
      especialidad: doctor.specialty || 'Medicina General',
      email: `${nombreCompleto.toLowerCase().replace(/\s+/g, '.')}@hospital.com`,
      telefono: '+1 234 567 9000',
      numeroLicencia: `MED-${doctor.id?.toString().padStart(3, '0')}`,
      consultorioId: 1
    };
  }

  private mapServiceToConsultorio(service: Service): Consultorio {
    return {
      id: service.id,
      nombre: service.name || `Servicio ${service.id}`,
      ubicacion: `Consultorio ${service.id} - ${service.business?.name || 'Clínica'}`,
      capacidad: 5,
      equipamiento: 'Equipamiento estándar de consultorio médico'
    };
  }

  // === DATOS DE PRUEBA (FALLBACK) ===
  private getPacientesPrueba(): Paciente[] {
    return [
      {
        id: 1,
        nombre: 'Juan Carlos',
        apellido: 'Pérez González',
        email: 'juan.perez@email.com',
        telefono: '+57 300 123 4567',
        fechaNacimiento: '1990-05-15',
        genero: 'MASCULINO',
        direccion: 'Calle 123 #45-67, Bogotá',
        numeroDocumento: '12345678',
        tipoDocumento: 'CEDULA'
      },
      {
        id: 2,
        nombre: 'María Fernanda',
        apellido: 'González López',
        email: 'maria.gonzalez@email.com',
        telefono: '+57 300 987 6543',
        fechaNacimiento: '1985-09-22',
        genero: 'FEMENINO',
        direccion: 'Carrera 7 #12-34, Medellín',
        numeroDocumento: '87654321',
        tipoDocumento: 'CEDULA'
      },
      {
        id: 3,
        nombre: 'Carlos Eduardo',
        apellido: 'Rodríguez Martínez',
        email: 'carlos.rodriguez@email.com',
        telefono: '+57 300 555 1234',
        fechaNacimiento: '1978-12-10',
        genero: 'MASCULINO',
        direccion: 'Avenida 19 #89-12, Cali',
        numeroDocumento: '11223344',
        tipoDocumento: 'CEDULA'
      }
    ];
  }

  private getMedicosPrueba(): Medico[] {
    return [
      {
        id: 1,
        nombre: 'Dra. Ana María',
        apellido: 'Martínez Silva',
        especialidad: 'Medicina General',
        email: 'ana.martinez@hospital.com',
        telefono: '+57 300 111 2222',
        numeroLicencia: 'MED-001-2023',
        consultorioId: 1
      },
      {
        id: 2,
        nombre: 'Dr. Roberto',
        apellido: 'López Hernández',
        especialidad: 'Cardiología',
        email: 'roberto.lopez@hospital.com',
        telefono: '+57 300 333 4444',
        numeroLicencia: 'MED-002-2023',
        consultorioId: 2
      },
      {
        id: 3,
        nombre: 'Dra. Carmen',
        apellido: 'Ruiz Gómez',
        especialidad: 'Dermatología',
        email: 'carmen.ruiz@hospital.com',
        telefono: '+57 300 555 6666',
        numeroLicencia: 'MED-003-2023',
        consultorioId: 3
      }
    ];
  }

  private getConsultoriosPrueba(): Consultorio[] {
    return [
      {
        id: 1,
        nombre: 'Consultorio Medicina General',
        ubicacion: 'Planta Baja - Sala 101',
        capacidad: 4,
        equipamiento: 'Camilla, escritorio, tensiómetro, estetoscopio, báscula'
      },
      {
        id: 2,
        nombre: 'Consultorio Cardiología',
        ubicacion: 'Segundo Piso - Sala 201',
        capacidad: 6,
        equipamiento: 'Electrocardiógrafo, monitor cardíaco, desfibrilador, ecocardiografía'
      },
      {
        id: 3,
        nombre: 'Consultorio Dermatología',
        ubicacion: 'Primer Piso - Sala 105',
        capacidad: 3,
        equipamiento: 'Dermatoscopio, lámpara de aumento, criocirugía, láser'
      }
    ];
  }
}