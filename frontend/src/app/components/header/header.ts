import { Component } from '@angular/core';
import { LucideGraduationCap } from '@lucide/angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideGraduationCap],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  proyecto = 'Proyecto Integrador';
  titulo = 'Sistema de Gestion de Cursos';
}
