import { ExpressionType } from '@angular/compiler';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone:true,
  imports: [RouterModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {

  constructor(private router: Router) {} 
Ivanna(){
  console.log("click")
}
metodoLogin(){
    console.log("✅ Ingreso al if, login correcto");
    this.router.navigate(['/registro']);
   
  }

}




