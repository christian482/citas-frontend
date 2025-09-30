import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CitasListComponent } from './components/citas-list/citas-list.component';
import { CitaFormComponent } from './components/cita-form/cita-form.component';
import { CitaDetailComponent } from './components/cita-detail/cita-detail.component';
import { PacientesListComponent } from './components/pacientes-list/pacientes-list.component';
import { PacienteFormComponent } from './components/paciente-form/paciente-form.component';
import { MedicosListComponent } from './components/medicos-list/medicos-list.component';
import { MedicoFormComponent } from './components/medico-form/medico-form.component';
import { ConsultoriosListComponent } from './components/consultorios-list/consultorios-list.component';
import { ConsultorioFormComponent } from './components/consultorio-form/consultorio-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'citas', component: CitasListComponent },
  { path: 'citas/nueva', component: CitaFormComponent },
  { path: 'citas/editar/:id', component: CitaFormComponent },
  { path: 'citas/:id', component: CitaDetailComponent },
  { path: 'pacientes', component: PacientesListComponent },
  { path: 'pacientes/nuevo', component: PacienteFormComponent },
  { path: 'pacientes/editar/:id', component: PacienteFormComponent },
  { path: 'medicos', component: MedicosListComponent },
  { path: 'medicos/nuevo', component: MedicoFormComponent },
  { path: 'medicos/:id/editar', component: MedicoFormComponent },
  { path: 'consultorios', component: ConsultoriosListComponent },
  { path: 'consultorios/nuevo', component: ConsultorioFormComponent },
  { path: 'consultorios/:id/editar', component: ConsultorioFormComponent },
  { path: '**', redirectTo: '/dashboard' }
];
