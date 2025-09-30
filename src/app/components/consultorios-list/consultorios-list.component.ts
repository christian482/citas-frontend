import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonService } from '../../services/common.service';
import { Consultorio } from '../../models/common.model';

@Component({
  selector: 'app-consultorios-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './consultorios-list.component.html',
  styleUrl: './consultorios-list.component.scss'
})
export class ConsultoriosListComponent implements OnInit {
  consultorios: Consultorio[] = [];
  filteredConsultorios: Consultorio[] = [];
  searchTerm: string = '';
  loading: boolean = true;

  constructor(private commonService: CommonService) {}

  ngOnInit() {
    this.loadConsultorios();
  }

  loadConsultorios() {
    this.loading = true;
    this.commonService.getAllConsultorios().subscribe({
      next: (consultorios) => {
        this.consultorios = consultorios;
        this.filteredConsultorios = consultorios;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando consultorios:', error);
        this.loading = false;
      }
    });
  }

  filterConsultorios() {
    if (!this.searchTerm.trim()) {
      this.filteredConsultorios = this.consultorios;
    } else {
      const term = this.searchTerm.toLowerCase().trim();
      this.filteredConsultorios = this.consultorios.filter(consultorio =>
        consultorio.nombre.toLowerCase().includes(term) ||
        consultorio.ubicacion.toLowerCase().includes(term) ||
        consultorio.equipamiento?.toLowerCase().includes(term)
      );
    }
  }

  deleteConsultorio(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este consultorio?')) {
      this.commonService.deleteConsultorio(id).subscribe({
        next: () => {
          this.loadConsultorios();
        },
        error: (error) => {
          console.error('Error eliminando consultorio:', error);
          alert('Error al eliminar el consultorio');
        }
      });
    }
  }

  getTotalCapacity(): number {
    return this.filteredConsultorios.reduce((total, consultorio) => total + (consultorio.capacidad || 0), 0);
  }
}
