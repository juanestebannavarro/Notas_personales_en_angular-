import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Nota {
  id: number;
  texto: string;
  importante: boolean;
}

@Component({
  selector: 'app-nota',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nota.component.html',
  styleUrls: ['./nota.component.scss']
})
export class NotaComponent {
  @Input() nota!: Nota;
  @Output() importante = new EventEmitter<number>();
  @Output() eliminar = new EventEmitter<number>();
}