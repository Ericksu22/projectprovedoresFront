import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ importar esto
import { Router } from '@angular/router';


@Component({
  selector: 'app-marcaciones',
   standalone: true, // 👈 Si tu componente es standalone, esto debe estar
  imports: [CommonModule], // 👈 Asegúrate de incluir CommonModule aquí
  templateUrl: './marcaciones.html',
  styleUrl: './marcaciones.css'
})
export class Marcaciones {
   

   constructor(private router: Router){
    this.valorjhdg()
    this.valor=[
    {
        "trabajador": "Ivanna",
        "labor": "cortar pelo",
        "precio": "5",
        "descripcion": "corte de cabello bajo",
        "evidencia": "foto"
    },
    {
        "trabajador": "Celeste",
        "labor": "pintar cabello",
        "precio": "30",
        "descripcion": "pintado de cabello",
        "evidencia": "fot"
    },
    {
        "trabajador": "zainet",
        "labor": "jugar",
        "precio": "9",
        "descripcion": "jugar con los niñs",
        "evidencia": "foto"
    },
    {
        "trabajador": "andres",
        "labor": "cortar",
        "precio": "60",
        "descripcion": "cortar pollo",
        "evidencia": "foto"
    },
    {
        "trabajador": "fede",
        "labor": "molestar la vida",
        "precio": "90",
        "descripcion": "molestar la vida",
        "evidencia": "foto"
    },
    {
        "trabajador": "juan",
        "labor": "uñas",
        "precio": "20",
        "descripcion": "cortar uñas",
        "evidencia": "fotos"
    },
    {
        "trabajador": "ignacio",
        "labor": "lavado",
        "precio": "50",
        "descripcion": "lavado de viejos",
        "evidencia": "foto"
    },
    {
        "trabajador": "mnaomi",
        "labor": "masaje",
        "precio": "60",
        "descripcion": "masaje al cuerpo",
        "evidencia": "foto"
    },
    {
        "trabajador": "jose",
        "labor": "tatuar",
        "precio": "40",
        "descripcion": "tatuar culos",
        "evidencia": "foto"
    }
]

  }
   valor: any[] = []; 
  ejemplo:string="ivanna"
  numerovalo:number=23
  jsonceles= {
        "trabajador": "Ivanna",
        "labor": "cortar pelo",
        "precio": "5",
        "descripcion": "corte de cabello bajo",
        "evidencia": "foto"
    }
  


valorjhdg(){
  console.log("valor del arreglo", this.valor)
  console.log("ejemplo string", this.ejemplo)
  console.log("ejemplo numero", this.numerovalo)
  console.log("ejemplo json", this.jsonceles)
}


metodoregistro(){
    console.log("dzhzklkzgzjh")
    this.router.navigate(['/login']);
}

metodobitacora(){
    console.log("metodobitacora")
    this.router.navigate(['/bitacora']);
}

metodoreportes(){
    console.log("metodoreportes")
    this.router.navigate(['/reportes']);
}
metodosuministros(){
    console.log("metodsuministros")
    this.router.navigate(['/suministros']);
}
metodoprincipal(){
    console.log("Inicio de proceso principal")
    this.router.navigate(['/principal'])
}
metodoacciones(){
    console.log("inicio de proceso acciones")
    this.router.navigate(['/acciones']);
}
}
