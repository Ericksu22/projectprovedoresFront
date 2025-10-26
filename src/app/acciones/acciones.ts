import { CommonModule } from '@angular/common'; // ✅ importar esto
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // ✅ Importar esto
import { Console } from 'console';


@Component({
  selector: 'app-acciones',
  standalone: true, // 👈 Si tu componente es standalone, esto debe estar
  imports: [CommonModule, FormsModule],
  templateUrl: './acciones.html',
  styleUrl: './acciones.css'
})
export class Acciones {
  pantalla:number=0
  factura: string []=[]
  constructor(private router: Router) { 
    this.pantalla=0
  }

  metodoacciones(){
    console.log("inicio de proceso acciones")
    this.router.navigate(['/acciones']);
  }
  metodoreportes(){
    console.log("metodoreportes")
    this.router.navigate(['/reportes']);
  }
  metodobitacora(){
    console.log("metodobitacora")
    this.router.navigate(['/bitacora']);
  }
  metodosuministros(){
    console.log("metodsuministros")
    this.router.navigate(['/suministros']);
  }
  metodoprincipal(){
    console.log("Inicio de proceso principal")
    this.router.navigate(['/principal'])
  }

  
  
estilista(){
  console.log("inicio de proceso estilista")
   this.pantalla=1
   
}

manicurista(){
  console.log("inicio proceso manicurista")
  this.pantalla=2
}

barbero(){
  console.log("iniccio de proceso barbero")
  this.pantalla=3
}

maquillista(){
  console.log("inicio de proceso maquillista")
  this.pantalla=4
}
promocion(){
  console.log("inicio de proceso promocion")
  this.pantalla=5
}

recibeestilista(value:string){
   console.log("valor de value", value)
   this.factura.push(value)
   console.log("valor de factura", this.factura)
}

recibemanicurista(estilista:string){
  console.log("valor de estilista", estilista)
  this.factura.push(estilista)
  console.log("valor de factura", this.factura)
}

recibebarbero(barbero:string){
  console.log("valor de barbero", barbero)
  this.factura.push(barbero)
  console.log("valor de factura", this.barbero
  )
}

recibemaquillista(maquillista:string){
  console.log("valor de maquillista", maquillista)
  this.factura.push(maquillista)
  console.log("valor de factura", this.maquillista)
}

recibepromocion(promocion:string){
  console.log("factura de promocion", promocion)
  this.factura.push(promocion)
  console.log("valor de factura", this.promocion)
}
}
