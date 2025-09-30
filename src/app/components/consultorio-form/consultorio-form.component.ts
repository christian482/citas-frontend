import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonService } from '../../services/common.service';
import { Consultorio } from '../../models/common.model';

@Component({
  selector: 'app-consultorio-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './consultorio-form.component.html',
  styleUrl: './consultorio-form.component.scss'
})
export class ConsultorioFormComponent implements OnInit {
  consultorioForm: FormGroup;
  isEditMode: boolean = false;
  consultorioId: number | null = null;
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private commonService: CommonService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.consultorioForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      ubicacion: ['', [Validators.required, Validators.minLength(5)]],
      capacidad: ['', [Validators.required, Validators.min(1), Validators.max(50)]],
      equipamiento: ['']
    });
  }

  ngOnInit() {
    // Verificar si estamos en modo edición
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'nuevo') {
      this.isEditMode = true;
      this.consultorioId = parseInt(id);
      this.loadConsultorio();
    }
  }

  loadConsultorio() {
    if (this.consultorioId) {
      this.loading = true;
      this.commonService.getConsultorioById(this.consultorioId).subscribe({
        next: (consultorio) => {
          this.consultorioForm.patchValue(consultorio);
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando consultorio:', error);
          this.loading = false;
        }
      });
    }
  }

  onSubmit() {
    if (this.consultorioForm.valid) {
      this.loading = true;
      const consultorioData: Consultorio = {
        ...this.consultorioForm.value,
        capacidad: parseInt(this.consultorioForm.value.capacidad)
      };

      const operation = this.isEditMode 
        ? this.commonService.updateConsultorio(this.consultorioId!, consultorioData)
        : this.commonService.createConsultorio(consultorioData);

      operation.subscribe({
        next: () => {
          this.router.navigate(['/consultorios']);
        },
        error: (error) => {
          console.error('Error guardando consultorio:', error);
          this.loading = false;
          alert('Error al guardar el consultorio');
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  markFormGroupTouched() {
    Object.keys(this.consultorioForm.controls).forEach(key => {
      const control = this.consultorioForm.get(key);
      control?.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.consultorioForm.get(fieldName);
    return field ? field.invalid && field.touched : false;
  }

  getFieldError(fieldName: string): string {
    const field = this.consultorioForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${this.getFieldLabel(fieldName)} es requerido`;
      if (field.errors['minlength']) return `${this.getFieldLabel(fieldName)} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['min']) return `${this.getFieldLabel(fieldName)} debe ser mayor a ${field.errors['min'].min}`;
      if (field.errors['max']) return `${this.getFieldLabel(fieldName)} debe ser menor a ${field.errors['max'].max}`;
    }
    return '';
  }

  getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      nombre: 'Nombre',
      ubicacion: 'Ubicación',
      capacidad: 'Capacidad',
      equipamiento: 'Equipamiento'
    };
    return labels[fieldName] || fieldName;
  }
}
