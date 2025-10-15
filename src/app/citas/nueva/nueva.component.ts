import { Component, OnInit } from '@angular/core';
import { CommonService } from '../../services/common.service';
import { Paciente, Medico, Consultorio } from '../../models/common.model';

@Component({
  selector: 'app-nueva',
  templateUrl: './nueva.component.html',
  styleUrls: ['./nueva.component.css']
})
export class NuevaComponent implements OnInit {
  
  // 📋 Arrays para los combos
  pacientes: Paciente[] = [];
  medicos: Medico[] = [];
  consultorios: Consultorio[] = [];
  
  // 🔄 Estados de carga
  loadingPacientes = false;
  loadingMedicos = false;
  loadingConsultorios = false;

  // 📝 Modelo de la nueva cita
  nuevaCita = {
    date: '',
    serviceId: null,
    clientId: null,
    doctorId: null,
    businessId: 1,
    isCancelled: false
  };

  constructor(private commonService: CommonService) { }

  ngOnInit(): void {
    console.log('🚀 Inicializando componente Nueva Cita');
    this.cargarDatos();
  }

  private cargarDatos(): void {
    this.cargarPacientes();
    this.cargarMedicos();
    this.cargarConsultorios();
  }

  // 👥 Cargar pacientes
  private cargarPacientes(): void {
    this.loadingPacientes = true;
    console.log('📋 Cargando pacientes...');
    
    this.commonService.getAllPacientes().subscribe({
      next: (pacientes) => {
        this.pacientes = pacientes;
        this.loadingPacientes = false;
        console.log('✅ Pacientes cargados:', pacientes);
      },
      error: (error) => {
        console.error('❌ Error al cargar pacientes:', error);
        this.loadingPacientes = false;
        this.pacientes = [];
      }
    });
  }

  // 👨‍⚕️ Cargar médicos
  private cargarMedicos(): void {
    this.loadingMedicos = true;
    console.log('📋 Cargando médicos...');
    
    this.commonService.getAllMedicos().subscribe({
      next: (medicos) => {
        this.medicos = medicos;
        this.loadingMedicos = false;
        console.log('✅ Médicos cargados:', medicos);
      },
      error: (error) => {
        console.error('❌ Error al cargar médicos:', error);
        this.loadingMedicos = false;
        this.medicos = [];
      }
    });
  }

  // 🏥 Cargar consultorios
  private cargarConsultorios(): void {
    this.loadingConsultorios = true;
    console.log('📋 Cargando consultorios...');
    
    this.commonService.getAllConsultorios().subscribe({
      next: (consultorios) => {
        this.consultorios = consultorios;
        this.loadingConsultorios = false;
        console.log('✅ Consultorios cargados:', consultorios);
      },
      error: (error) => {
        console.error('❌ Error al cargar consultorios:', error);
        this.loadingConsultorios = false;
        this.consultorios = [];
      }
    });
  }

  // 💾 Guardar nueva cita
  onGuardarCita(): void {
    console.log('💾 Guardando nueva cita:', this.nuevaCita);
    
    if (!this.validarCita()) {
      return;
    }

    this.commonService.createCita(this.nuevaCita).subscribe({
      next: (response) => {
        console.log('✅ Cita creada exitosamente:', response);
        // Aquí puedes redirigir o mostrar un mensaje de éxito
      },
      error: (error) => {
        console.error('❌ Error al crear cita:', error);
        // Aquí puedes mostrar un mensaje de error
      }
    });
  }

  private validarCita(): boolean {
    if (!this.nuevaCita.date || !this.nuevaCita.clientId || 
        !this.nuevaCita.doctorId || !this.nuevaCita.serviceId) {
      console.warn('⚠️ Faltan campos obligatorios');
      return false;
    }
    return true;
  }

  // 🔄 Método para recargar datos manualmente
  recargarDatos(): void {
    console.log('🔄 Recargando todos los datos...');
    this.cargarDatos();
  }
}