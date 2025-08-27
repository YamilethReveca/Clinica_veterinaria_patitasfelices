import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CitasComponent } from './pages/citas/citas.component'
import { PacientesComponent } from './pages/pacientes/pacientes.component';
import { DoctoresComponent } from './pages/doctores/doctores.component';
import { RegistrarComponent } from './pages/registrar/registrar.component';
import { LoginComponent } from './pages/login/login.component';
import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { AppComponent } from './app.component';

const routes: Routes = [
  { path: '', component: HomeComponent},
  { path: 'citas', component: CitasComponent },
  { path: 'pacientes', component: PacientesComponent },
  { path: 'doctores', component: DoctoresComponent },
  { path: 'registrar', component: RegistrarComponent},
  { path: 'login', component: LoginComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
