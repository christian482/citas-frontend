import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { CitasService } from '../../services/citas.service';
import { CommonService } from '../../services/common.service';
import { Cita } from '../../models/cita.model';
import { Paciente, Medico, Consultorio } from '../../models/common.model';

@Component({
  selector: 'app-cita-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cita-detail.component.html',
  styleUrl: './cita-detail.component.scss'
})
export class CitaDetailComponent implements OnInit {
  cita?: Cita;
  paciente?: Paciente;
  medico?: Medico;
  consultorio?: Consultorio;
  cargando = true;
  citaId?: number;

  constructor(
    private citasService: CitasService,
    private commonService: CommonService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.citaId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.citaId) {
      this.cargarCita();
    } else {
      this.router.navigate(['/citas']);
    }
  }

  cargarCita() {
    if (this.citaId) {
      this.citasService.getCitaById(this.citaId).subscribe({
        next: (cita) => {
          this.cita = cita;
          this.cargarDatosRelacionados();
        },
        error: (error) => {
          console.error('Error al cargar cita:', error);
          this.cargando = false;
          this.router.navigate(['/citas']);
        }
      });
    }
  }

  cargarDatosRelacionados() {
    if (this.cita) {
      // Cargar datos del paciente
      this.commonService.getPacienteById(this.cita.pacienteId).subscribe({
        next: (paciente) => this.paciente = paciente,
        error: (error) => console.error('Error al cargar paciente:', error)
      });

      // Cargar datos del médico
      this.commonService.getMedicoById(this.cita.medicoId).subscribe({
        next: (medico) => this.medico = medico,
        error: (error) => console.error('Error al cargar médico:', error)
      });

      // Cargar datos del consultorio si existe
      if (this.cita.consultorioId) {
        this.commonService.getConsultorioById(this.cita.consultorioId).subscribe({
          next: (consultorio) => this.consultorio = consultorio,
          error: (error) => console.error('Error al cargar consultorio:', error)
        });
      }

      this.cargando = false;
    }
  }

  cambiarEstado(nuevoEstado: string) {
    if (this.cita && this.cita.id) {
      this.citasService.cambiarEstado(this.cita.id, nuevoEstado).subscribe({
        next: () => {
          this.cargarCita();
        },
        error: (error) => {
          console.error('Error al cambiar estado:', error);
          alert('Error al cambiar el estado. Inténtalo de nuevo.');
        }
      });
    }
  }

  eliminarCita() {
    if (this.cita && this.cita.id && confirm('¿Estás seguro de que quieres eliminar esta cita?')) {
      this.citasService.deleteCita(this.cita.id).subscribe({
        next: () => {
          this.router.navigate(['/citas']);
        },
        error: (error) => {
          console.error('Error al eliminar cita:', error);
          alert('Error al eliminar la cita. Inténtalo de nuevo.');
        }
      });
    }
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return 'badge bg-warning text-dark';
      case 'CONFIRMADA': return 'badge bg-success';
      case 'COMPLETADA': return 'badge bg-secondary';
      case 'CANCELADA': return 'badge bg-danger';
      default: return 'badge bg-light text-dark';
    }
  }

  getEstadoIcon(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return '⏳';
      case 'CONFIRMADA': return '✅';
      case 'COMPLETADA': return '✔️';
      case 'CANCELADA': return '❌';
      default: return '❓';
    }
  }
}
