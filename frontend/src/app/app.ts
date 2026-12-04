import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { ListaCursos, Curso } from './components/lista-cursos/lista-cursos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Footer, ListaCursos],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  cursos: Curso[] = [
    {
      id: 1,
      nombre: 'Desarrollo de Aplicaciones Web Avanzado',
      docente: 'Ing. Joel Barba',
      activo: true,
    },
    {
      id: 2,
      nombre: 'Programacion Orientada a Objetos',
      docente: 'Ing. Maria Lopez',
      activo: true,
    },
    {
      id: 3,
      nombre: 'Base de Datos',
      docente: 'Ing. Carlos Perez',
      activo: false,
    },
  ];
}
