import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonService } from '../../services/common.service';
import { Paciente } from '../../models/common.model';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './paciente-form.component.html',
  styleUrl: './paciente-form.component.scss'
})
export class PacienteFormComponent implements OnInit {
  pacienteForm: FormGroup;
  isEditMode = false;
  pacienteId?: number;
  cargando = false;
  guardando = false;

  constructor(
    private fb: FormBuilder,
    private commonService: CommonService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.pacienteForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]+$/)]],
      fechaNacimiento: ['', Validators.required],
      genero: ['', Validators.required],
      direccion: [''],
      tipoDocumento: [''],
      numeroDocumento: ['']
    });
  }

  ngOnInit() {
    // Verificar si estamos en modo edición
    this.pacienteId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.pacienteId) {
      this.isEditMode = true;
      this.cargarPaciente();
    }
  }

  cargarPaciente() {
    if (this.pacienteId) {
      this.cargando = true;
      this.commonService.getPacienteById(this.pacienteId).subscribe({
        next: (paciente) => {
          // Formatear la fecha para el input date
          const fechaFormateada = new Date(paciente.fechaNacimiento).toISOString().split('T')[0];
          
          this.pacienteForm.patchValue({
            nombre: paciente.nombre,
            apellido: paciente.apellido,
            email: paciente.email,
            telefono: paciente.telefono,
            fechaNacimiento: fechaFormateada,
            genero: paciente.genero,
            direccion: paciente.direccion,
            tipoDocumento: paciente.tipoDocumento,
            numeroDocumento: paciente.numeroDocumento
          });
          this.cargando = false;
        },
        error: (error) => {
          console.error('Error al cargar paciente:', error);
          this.cargando = false;
          this.router.navigate(['/pacientes']);
        }
      });
    }
  }

  onSubmit() {
    if (this.pacienteForm.valid) {
      this.guardando = true;
      
      const formData = this.pacienteForm.value;
      const pacienteData: Paciente = {
        nombre: formData.nombre,
        apellido: formData.apellido,
        email: formData.email,
        telefono: formData.telefono,
        fechaNacimiento: formData.fechaNacimiento,
        genero: formData.genero,
        direccion: formData.direccion || undefined,
        tipoDocumento: formData.tipoDocumento || undefined,
        numeroDocumento: formData.numeroDocumento || undefined
      };
      
      if (this.isEditMode && this.pacienteId) {
        // Actualizar paciente existente
        this.commonService.updatePaciente(this.pacienteId, pacienteData).subscribe({
          next: () => {
            this.guardando = false;
            this.router.navigate(['/pacientes']);
          },
          error: (error) => {
            console.error('Error al actualizar paciente:', error);
            this.guardando = false;
            alert('Error al actualizar el paciente. Verifica los datos e inténtalo de nuevo.');
          }
        });
      } else {
        // Crear nuevo paciente
        this.commonService.createPaciente(pacienteData).subscribe({
          next: () => {
            this.guardando = false;
            this.router.navigate(['/pacientes']);
          },
          error: (error) => {
            console.error('Error al crear paciente:', error);
            this.guardando = false;
            alert('Error al crear el paciente. Verifica los datos e inténtalo de nuevo.');
          }
        });
      }
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.pacienteForm.controls).forEach(key => {
        this.pacienteForm.get(key)?.markAsTouched();
      });
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.pacienteForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.pacienteForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${this.getFieldDisplayName(fieldName)} es requerido`;
      if (field.errors['minlength']) return `${this.getFieldDisplayName(fieldName)} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['email']) return 'Formato de email inválido';
      if (field.errors['pattern']) return 'Formato inválido';
    }
    return '';
  }

  getFieldDisplayName(fieldName: string): string {
    const names: { [key: string]: string } = {
      'nombre': 'Nombre',
      'apellido': 'Apellido',
      'email': 'Email',
      'telefono': 'Teléfono',
      'fechaNacimiento': 'Fecha de nacimiento',
      'genero': 'Género',
      'direccion': 'Dirección',
      'tipoDocumento': 'Tipo de documento',
      'numeroDocumento': 'Número de documento'
    };
    return names[fieldName] || fieldName;
  }

  onCancel() {
    this.router.navigate(['/pacientes']);
  }
}
