import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css',
})
export class ListaCursos {
  @Input() cursos: Curso[] = [];

  cambiarEstado(curso: Curso): void {
    curso.activo = !curso.activo;
  }
}
