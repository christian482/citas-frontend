import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonService } from '../../services/common.service';
import { Paciente } from '../../models/common.model';

@Component({
  selector: 'app-pacientes-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './pacientes-list.component.html',
  styleUrl: './pacientes-list.component.scss'
})
export class PacientesListComponent implements OnInit {
  pacientes: Paciente[] = [];
  pacientesFiltrados: Paciente[] = [];
  filtroBusqueda: string = '';
  cargando: boolean = false;

  constructor(
    private commonService: CommonService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cargarPacientes();
  }

  cargarPacientes() {
    this.cargando = true;
    this.commonService.getAllPacientes().subscribe({
      next: (pacientes) => {
        this.pacientes = pacientes;
        this.aplicarFiltros();
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al cargar pacientes:', error);
        this.cargando = false;
      }
    });
  }

  aplicarFiltros() {
    let resultado = [...this.pacientes];

    // Filtrar por búsqueda
    if (this.filtroBusqueda.trim()) {
      const busqueda = this.filtroBusqueda.toLowerCase();
      resultado = resultado.filter(paciente => 
        paciente.nombre.toLowerCase().includes(busqueda) ||
        paciente.apellido.toLowerCase().includes(busqueda) ||
        paciente.email.toLowerCase().includes(busqueda) ||
        paciente.telefono.includes(busqueda) ||
        (paciente.numeroDocumento && paciente.numeroDocumento.includes(busqueda))
      );
    }

    this.pacientesFiltrados = resultado;
  }

  onBusquedaChange() {
    this.aplicarFiltros();
  }

  eliminarPaciente(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este paciente?')) {
      this.commonService.deletePaciente(id).subscribe({
        next: () => {
          this.cargarPacientes();
        },
        error: (error) => {
          console.error('Error al eliminar paciente:', error);
          alert('Error al eliminar el paciente. Inténtalo de nuevo.');
        }
      });
    }
  }

  verCitasPaciente(pacienteId: number) {
    this.router.navigate(['/citas'], { queryParams: { paciente: pacienteId } });
  }

  getGeneroIcon(genero: string): string {
    switch (genero) {
      case 'MASCULINO': return '👨';
      case 'FEMENINO': return '👩';
      default: return '🧑';
    }
  }

  calcularEdad(fechaNacimiento: string): number {
    const nacimiento = new Date(fechaNacimiento);
    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    return edad;
  }
}
