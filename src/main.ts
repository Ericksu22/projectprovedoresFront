import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Login } from './app/login/login';
import { Marcaciones } from './app/marcaciones/marcaciones';
import { Registro } from './app/registro/registro';
import { Bitacora } from './app/bitacora/bitacora';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
const routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'principal', component: Marcaciones },
  { path: 'registro', component: Registro },
  { path: 'bitacora', component: Bitacora }
];


bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
