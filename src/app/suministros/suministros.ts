import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-suministros',
  standalone: true, // 👈 Si tu componente es standalone, esto debe estar
  imports: [CommonModule],
  templateUrl: './suministros.html',
  styleUrls: ['./suministros.css'],
})
export class Suministros {
  constructor(private router: Router) { }

  suministros() {
    console.log("metodosuministros")
    this.router.navigate(['/suministros'])
  }
  reportes() {
    console.log("Ir a reportes");
    this.router.navigate(['/reportes']);
  }
  acciones() {
    console.log("Inicio de proceso de suministros")
    this.router.navigate(['/acciones'])
  }
  principal(){
    console.log("Inicio de proceso de principal")
    this.router.navigate(['/principal'])
  }
  bitacora(){
    console.log("Inicio de proceso de bitacora")
    this.router.navigate(['/bitacora'])
  }
}
