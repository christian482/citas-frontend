import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonService } from '../../services/common.service';
import { Medico, Consultorio } from '../../models/common.model';

@Component({
  selector: 'app-medico-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './medico-form.component.html',
  styleUrl: './medico-form.component.scss'
})
export class MedicoFormComponent implements OnInit {
  medicoForm: FormGroup;
  consultorios: Consultorio[] = [];
  isEditMode: boolean = false;
  medicoId: number | null = null;
  loading: boolean = false;

  especialidades = [
    'Medicina General',
    'Cardiología',
    'Dermatología',
    'Ginecología',
    'Neurología',
    'Oftalmología',
    'Pediatría',
    'Psiquiatría',
    'Traumatología',
    'Urología',
    'Endocrinología',
    'Gastroenterología',
    'Oncología',
    'Ortopedia',
    'Radiología'
  ];

  constructor(
    private fb: FormBuilder,
    private commonService: CommonService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.medicoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido: ['', [Validators.required, Validators.minLength(2)]],
      especialidad: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      numeroLicencia: ['', Validators.required],
      consultorioId: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadConsultorios();
    
    // Verificar si estamos en modo edición
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'nuevo') {
      this.isEditMode = true;
      this.medicoId = parseInt(id);
      this.loadMedico();
    }
  }

  loadConsultorios() {
    this.commonService.getAllConsultorios().subscribe({
      next: (consultorios) => {
        this.consultorios = consultorios;
      },
      error: (error) => {
        console.error('Error cargando consultorios:', error);
      }
    });
  }

  loadMedico() {
    if (this.medicoId) {
      this.loading = true;
      this.commonService.getMedicoById(this.medicoId).subscribe({
        next: (medico) => {
          this.medicoForm.patchValue(medico);
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando médico:', error);
          this.loading = false;
        }
      });
    }
  }

  onSubmit() {
    if (this.medicoForm.valid) {
      this.loading = true;
      const medicoData: Medico = {
        ...this.medicoForm.value,
        consultorioId: parseInt(this.medicoForm.value.consultorioId)
      };

      const operation = this.isEditMode 
        ? this.commonService.updateMedico(this.medicoId!, medicoData)
        : this.commonService.createMedico(medicoData);

      operation.subscribe({
        next: () => {
          this.router.navigate(['/medicos']);
        },
        error: (error) => {
          console.error('Error guardando médico:', error);
          this.loading = false;
          alert('Error al guardar el médico');
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  markFormGroupTouched() {
    Object.keys(this.medicoForm.controls).forEach(key => {
      const control = this.medicoForm.get(key);
      control?.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.medicoForm.get(fieldName);
    return field ? field.invalid && field.touched : false;
  }

  getFieldError(fieldName: string): string {
    const field = this.medicoForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${this.getFieldLabel(fieldName)} es requerido`;
      if (field.errors['email']) return 'Email no válido';
      if (field.errors['minlength']) return `${this.getFieldLabel(fieldName)} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
    }
    return '';
  }

  getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      nombre: 'Nombre',
      apellido: 'Apellido',
      especialidad: 'Especialidad',
      email: 'Email',
      telefono: 'Teléfono',
      numeroLicencia: 'Número de Licencia',
      consultorioId: 'Consultorio'
    };
    return labels[fieldName] || fieldName;
  }
}
