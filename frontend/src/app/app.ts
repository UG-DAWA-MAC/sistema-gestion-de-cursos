import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { ListaCursos, Curso } from './components/lista-cursos/lista-cursos';
import { FormularioCurso } from './components/formulario-curso/formulario-curso';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Footer, ListaCursos, FormularioCurso],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  cursos: Curso[] = [
    {
      id: 1,
      nombre: 'Desarrollo de Aplicaciones Web Avanzado',
      docente: 'Ing. Barba Salazar Joel',
      activo: true,
    },
    {
      id: 2,
      nombre: 'Calidad del Software',
      docente: 'Ing. Peralta Guaraca Tania',
      activo: true,
    },
    {
      id: 3,
      nombre: 'Inteligencia de Negocios',
      docente: 'Ing. Tejada Yepez Silvia',
      activo: false,
    },
  ];

  agregarCurso(nuevoCurso: Omit<Curso, 'id'>): void {
    const siguienteId = this.cursos.length > 0 ? Math.max(...this.cursos.map((curso) => curso.id)) + 1 : 1;

    this.cursos = [
      ...this.cursos,
      {
        id: siguienteId,
        ...nuevoCurso,
      },
    ];
  }
}
