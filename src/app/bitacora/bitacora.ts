import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';



@Component({
  selector: 'app-bitacora',
standalone: true, // 👈 Si tu componente es standalone, esto debe estar
  imports: [CommonModule], // 
  templateUrl: './bitacora.html',
  styleUrl: './bitacora.css'
})
export class Bitacora {
   constructor(private router:Router){

   }

  bitacora(){
    console.log("metodobitacora")
     this.router.navigate(['/bitacora']);
  }


  reportes(){
    console.log("Inicio de proceso de reportes")
    this.router.navigate(['/reportes']);
  }

  
   principal(){
    console.log("Inicio de proceso principal")
    this.router.navigate(['/principal'])
   }


   suministros(){
    console.log("Inicio de proceso de suministros")
    this.router.navigate(['/suministros'])
   }
   acciones(){
    console.log("Inicio de proceso de suministros")
    this.router.navigate(['/acciones'])
   }
}
