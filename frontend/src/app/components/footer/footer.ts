import { Component } from '@angular/core';
import { LucideSchool } from '@lucide/angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LucideSchool],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  texto = 'Sistema de Gestion de Cursos';
  detalle = 'Desarrollo de Aplicaciones Web Avanzado';
}
