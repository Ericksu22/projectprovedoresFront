import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Marcaciones } from './marcaciones/marcaciones';
import { Registro } from './registro/registro';
import { Bitacora } from './bitacora/bitacora';
import { Reportes } from './reportes/reportes';
import { Suministros } from './suministros/suministros';
import { Acciones } from './acciones/acciones';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'principal', component: Marcaciones },
  { path: 'registro', component: Registro },
  { path: 'bitacora', component: Bitacora },
  { path: 'reportes', component: Reportes },
  { path: 'suministros', component: Suministros },
  { path: 'acciones', component:Acciones}
];
