import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormularioComponent } from '../formulario/formulario.component';
import { NotaComponent } from '../nota/nota.component';

interface Nota {
  id: number;
  texto: string;
  importante: boolean;
}

@Component({
  selector: 'app-lista-notas',
  standalone: true,
  imports: [CommonModule, FormularioComponent, NotaComponent],
  templateUrl: './lista-notas.component.html',
  styleUrls: ['./lista-notas.component.scss']
})
export class ListaNotasComponent {
  notas: Nota[] = [];
  contador: number = 0;

  agregarNota(texto: string): void {
    this.notas.push({
      id: this.contador++,
      texto: texto,
      importante: false
    });
  }

  marcarImportante(id: number): void {
    const nota = this.notas.find(n => n.id === id);
    if (nota) nota.importante = !nota.importante;
    this.notas.sort((a, b) => Number(b.importante) - Number(a.importante));
  }

  eliminarNota(id: number): void {
    this.notas = this.notas.filter(n => n.id !== id);
  }
}