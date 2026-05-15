import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.scss']
})
export class FormularioComponent {
  texto: string = '';
  @Output() notaAgregada = new EventEmitter<string>();

  agregar(): void {
    if (this.texto.trim()) {
      this.notaAgregada.emit(this.texto.trim());
      this.texto = '';
    }
  }
}
