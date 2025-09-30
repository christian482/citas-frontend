import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CitasService } from '../../services/citas.service';
import { CommonService } from '../../services/common.service';
import { Cita, CreateCitaRequest, UpdateCitaRequest } from '../../models/cita.model';
import { Paciente, Medico, Consultorio } from '../../models/common.model';

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cita-form.component.html',
  styleUrl: './cita-form.component.scss'
})
export class CitaFormComponent implements OnInit {
  citaForm: FormGroup;
  isEditMode = false;
  citaId?: number;
  cargando = false;
  guardando = false;

  pacientes: Paciente[] = [];
  medicos: Medico[] = [];
  consultorios: Consultorio[] = [];

  constructor(
    private fb: FormBuilder,
    private citasService: CitasService,
    private commonService: CommonService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.citaForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      fechaHora: ['', Validators.required],
      duracion: [30, [Validators.required, Validators.min(15), Validators.max(480)]],
      pacienteId: ['', Validators.required],
      medicoId: ['', Validators.required],
      consultorioId: ['']
    });
  }

  ngOnInit() {
    this.cargarDatos();
    
    // Verificar si estamos en modo edición
    this.citaId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.citaId) {
      this.isEditMode = true;
      this.cargarCita();
    }
  }

  cargarDatos() {
    // Cargar pacientes, médicos y consultorios
    this.commonService.getAllPacientes().subscribe({
      next: (pacientes) => this.pacientes = pacientes,
      error: (error) => console.error('Error al cargar pacientes:', error)
    });

    this.commonService.getAllMedicos().subscribe({
      next: (medicos) => this.medicos = medicos,
      error: (error) => console.error('Error al cargar médicos:', error)
    });

    this.commonService.getAllConsultorios().subscribe({
      next: (consultorios) => this.consultorios = consultorios,
      error: (error) => console.error('Error al cargar consultorios:', error)
    });
  }

  cargarCita() {
    if (this.citaId) {
      this.cargando = true;
      this.citasService.getCitaById(this.citaId).subscribe({
        next: (cita) => {
          // Formatear la fecha para el input datetime-local
          const fechaFormateada = new Date(cita.fechaHora).toISOString().slice(0, 16);
          
          this.citaForm.patchValue({
            titulo: cita.titulo,
            descripcion: cita.descripcion,
            fechaHora: fechaFormateada,
            duracion: cita.duracion,
            pacienteId: cita.pacienteId,
            medicoId: cita.medicoId,
            consultorioId: cita.consultorioId
          });
          this.cargando = false;
        },
        error: (error) => {
          console.error('Error al cargar cita:', error);
          this.cargando = false;
          this.router.navigate(['/citas']);
        }
      });
    }
  }

  onSubmit() {
    if (this.citaForm.valid) {
      this.guardando = true;
      
      const formData = this.citaForm.value;
      
      if (this.isEditMode && this.citaId) {
        // Actualizar cita existente
        const updateData: UpdateCitaRequest = {
          titulo: formData.titulo,
          descripcion: formData.descripcion,
          fechaHora: formData.fechaHora,
          duracion: formData.duracion,
          consultorioId: formData.consultorioId || undefined
        };
        
        this.citasService.updateCita(this.citaId, updateData).subscribe({
          next: () => {
            this.guardando = false;
            this.router.navigate(['/citas']);
          },
          error: (error) => {
            console.error('Error al actualizar cita:', error);
            this.guardando = false;
          }
        });
      } else {
        // Crear nueva cita
        const createData: CreateCitaRequest = {
          titulo: formData.titulo,
          descripcion: formData.descripcion,
          fechaHora: formData.fechaHora,
          duracion: formData.duracion,
          pacienteId: formData.pacienteId,
          medicoId: formData.medicoId,
          consultorioId: formData.consultorioId || undefined
        };
        
        this.citasService.createCita(createData).subscribe({
          next: () => {
            this.guardando = false;
            this.router.navigate(['/citas']);
          },
          error: (error) => {
            console.error('Error al crear cita:', error);
            this.guardando = false;
          }
        });
      }
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.citaForm.controls).forEach(key => {
        this.citaForm.get(key)?.markAsTouched();
      });
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.citaForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.citaForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${fieldName} es requerido`;
      if (field.errors['minlength']) return `${fieldName} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['min']) return `${fieldName} debe ser mayor a ${field.errors['min'].min}`;
      if (field.errors['max']) return `${fieldName} debe ser menor a ${field.errors['max'].max}`;
    }
    return '';
  }

  onCancel() {
    this.router.navigate(['/citas']);
  }
}
