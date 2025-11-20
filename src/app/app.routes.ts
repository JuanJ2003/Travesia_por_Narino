import { Routes } from '@angular/router';
import { Login } from './views/login/login';
import { Registro } from './views/registro/registro';
import { Home } from './views/home/home';
import { Detail } from './views/detail/detail';
import { AuthGuard } from './guards/auth';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'detalle/:id', component: Detail },
  { path: 'registro', component: Registro },

  //Ruta protegida con JWT
  { path: 'home', component: Home, canActivate: [AuthGuard] },
];
