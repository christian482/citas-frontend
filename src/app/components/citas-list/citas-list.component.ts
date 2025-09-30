import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CitasService } from '../../services/citas.service';
import { Cita } from '../../models/cita.model';

@Component({
  selector: 'app-citas-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './citas-list.component.html',
  styleUrl: './citas-list.component.scss'
})
export class CitasListComponent implements OnInit {
  citas: Cita[] = [];
  citasFiltradas: Cita[] = [];
  filtroEstado: string = 'TODAS';
  filtroBusqueda: string = '';
  cargando: boolean = false;

  constructor(private citasService: CitasService) {}

  ngOnInit() {
    this.cargarCitas();
  }

  cargarCitas() {
    this.cargando = true;
    this.citasService.getAllCitas().subscribe({
      next: (citas) => {
        this.citas = citas;
        this.aplicarFiltros();
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al cargar citas:', error);
        this.cargando = false;
      }
    });
  }

  aplicarFiltros() {
    let resultado = [...this.citas];

    // Filtrar por estado
    if (this.filtroEstado !== 'TODAS') {
      resultado = resultado.filter(cita => cita.estado === this.filtroEstado);
    }

    // Filtrar por búsqueda
    if (this.filtroBusqueda.trim()) {
      const busqueda = this.filtroBusqueda.toLowerCase();
      resultado = resultado.filter(cita => 
        cita.titulo.toLowerCase().includes(busqueda) ||
        cita.descripcion.toLowerCase().includes(busqueda)
      );
    }

    this.citasFiltradas = resultado;
  }

  onFiltroEstadoChange() {
    this.aplicarFiltros();
  }

  onBusquedaChange() {
    this.aplicarFiltros();
  }

  eliminarCita(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar esta cita?')) {
      this.citasService.deleteCita(id).subscribe({
        next: () => {
          this.cargarCitas();
        },
        error: (error) => {
          console.error('Error al eliminar cita:', error);
          alert('Error al eliminar la cita. Inténtalo de nuevo.');
        }
      });
    }
  }

  cambiarEstado(cita: Cita, nuevoEstado: string) {
    if (cita.id) {
      this.citasService.cambiarEstado(cita.id, nuevoEstado).subscribe({
        next: () => {
          this.cargarCitas();
        },
        error: (error) => {
          console.error('Error al cambiar estado:', error);
          alert('Error al cambiar el estado. Inténtalo de nuevo.');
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
}
