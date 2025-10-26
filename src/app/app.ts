import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'; // ✅ importar esto


@Component({
  standalone: true, 
  selector: 'app-root',
    imports: [CommonModule, RouterOutlet], // ✅ importa CommonModul
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 //
  protected readonly title = signal('controlServicios');
 
}




