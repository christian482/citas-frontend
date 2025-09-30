import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CitasService } from '../../services/citas.service';
import { Cita } from '../../models/cita.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  citasRecientes: Cita[] = [];
  estadisticas = {
    total: 0,
    pendientes: 0,
    confirmadas: 0,
    completadas: 0,
    canceladas: 0
  };

  constructor(private citasService: CitasService) {}

  ngOnInit() {
    this.cargarEstadisticas();
    this.cargarCitasRecientes();
  }

  cargarEstadisticas() {
    this.citasService.getAllCitas().subscribe({
      next: (citas) => {
        this.estadisticas.total = citas.length;
        this.estadisticas.pendientes = citas.filter(c => c.estado === 'PENDIENTE').length;
        this.estadisticas.confirmadas = citas.filter(c => c.estado === 'CONFIRMADA').length;
        this.estadisticas.completadas = citas.filter(c => c.estado === 'COMPLETADA').length;
        this.estadisticas.canceladas = citas.filter(c => c.estado === 'CANCELADA').length;
      },
      error: (error) => {
        console.error('Error al cargar estadísticas:', error);
      }
    });
  }

  cargarCitasRecientes() {
    this.citasService.getAllCitas().subscribe({
      next: (citas) => {
        // Ordenar por fecha más reciente y tomar las primeras 5
        this.citasRecientes = citas
          .sort((a, b) => new Date(b.fechaHora).getTime() - new Date(a.fechaHora).getTime())
          .slice(0, 5);
      },
      error: (error) => {
        console.error('Error al cargar citas recientes:', error);
      }
    });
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
