import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario-curso',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-curso.html',
  styleUrl: './formulario-curso.css',
})
export class FormularioCurso {
  @Output() cursoAgregado = new EventEmitter<{
    nombre: string;
    docente: string;
    activo: boolean;
  }>();

  nombre = '';
  docente = '';
  activo = true;

  agregarCurso(): void {
    if (this.nombre.trim() === '' || this.docente.trim() === '') {
      alert('Por favor, complete el nombre del curso y el docente.');
      return;
    }

    const nuevoCurso = {
      nombre: this.nombre.trim(),
      docente: this.docente.trim(),
      activo: this.activo,
    };

    this.cursoAgregado.emit(nuevoCurso);

    this.nombre = '';
    this.docente = '';
    this.activo = true;
  }
}
