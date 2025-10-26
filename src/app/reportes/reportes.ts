import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-reportes',
  standalone: true, // 👈 Si tu componente es standalone, esto debe estar
  imports: [CommonModule],
  templateUrl: './reportes.html',
  styleUrls: ['./reportes.css'],
})
export class Reportes {
  constructor(private router: Router) { }



  metodoreportes() {
    console.log("metodoreportes")
    this.router.navigate(['/reportes']);
  }

  metodobitacora() {
    console.log("inicio proceso metodo bitacora")
    this.router.navigate(['/bitacora']);
  }
  metodosuministros() {
    console.log("inicio de proceso suministros")
    this.router.navigate(['/suministros'])
  }

  metodoprincipal() {
    console.log("Inicio de proceso principal")
    this.router.navigate(['/principal'])
  }
  metodoacciones() {
    console.log("Inicio de proceso de suministros")
    this.router.navigate(['/acciones'])
  }
}