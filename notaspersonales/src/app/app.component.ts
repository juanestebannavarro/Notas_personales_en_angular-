import { Component } from '@angular/core';
import { ListaNotasComponent } from './lista-notas/lista-notas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaNotasComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'notas';
}