import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // 👈 IMPORTANTE


@Component({
  selector: 'app-login',
  standalone:true,
  imports: [CommonModule,FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
   


  usuario:string=""
  pass:string=""
  login=[
    {
      user:"Erick22",
      pass:"Erick22"
    }
  ]
  constructor(private router: Router) {} 



  metodoLogin(){
    console.log("valor del usuario",this.usuario)
    console.log("valor de la password", this.pass)
    console.log("Inicio de proceso de metodo login")
    const usuarioEncontrado = this.login.find(
    x => x.user === this.usuario && x.pass === this.pass
    );
    if (usuarioEncontrado) {
      console.log("✅ Ingreso al if, login correcto");
      this.router.navigate(['/principal']);
    } else {
  console.log("❌ Usuario o contraseña incorrectos");
}
  }
   claseivanna(){
    console.log("Hola ivanna como estas")
   }


}
