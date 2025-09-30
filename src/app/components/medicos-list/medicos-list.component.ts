import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonService } from '../../services/common.service';
import { Medico } from '../../models/common.model';

@Component({
  selector: 'app-medicos-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './medicos-list.component.html',
  styleUrl: './medicos-list.component.scss'
})
export class MedicosListComponent implements OnInit {
  medicos: Medico[] = [];
  filteredMedicos: Medico[] = [];
  searchTerm: string = '';
  loading: boolean = true;

  constructor(private commonService: CommonService) {}

  ngOnInit() {
    this.loadMedicos();
  }

  loadMedicos() {
    this.loading = true;
    this.commonService.getAllMedicos().subscribe({
      next: (medicos) => {
        this.medicos = medicos;
        this.filteredMedicos = medicos;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando médicos:', error);
        this.loading = false;
      }
    });
  }

  filterMedicos() {
    if (!this.searchTerm.trim()) {
      this.filteredMedicos = this.medicos;
    } else {
      const term = this.searchTerm.toLowerCase().trim();
      this.filteredMedicos = this.medicos.filter(medico =>
        medico.nombre.toLowerCase().includes(term) ||
        medico.apellido.toLowerCase().includes(term) ||
        medico.especialidad.toLowerCase().includes(term) ||
        medico.email.toLowerCase().includes(term)
      );
    }
  }

  deleteMedico(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este médico?')) {
      this.commonService.deleteMedico(id).subscribe({
        next: () => {
          this.loadMedicos();
        },
        error: (error) => {
          console.error('Error eliminando médico:', error);
          alert('Error al eliminar el médico');
        }
      });
    }
  }
}
