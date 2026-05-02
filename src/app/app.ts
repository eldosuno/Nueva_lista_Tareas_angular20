import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Tareas } from './services/tareas';

@Component({
  selector: 'app-root',
  imports: [CommonModule,RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  
  listaTareas = signal<string[]>([]);
  nuevaTarea = signal<string>('');

  private _tareasService = inject(Tareas);

  ngOnInit(): void {
    this.listaTareas.set(this._tareasService.getTareas());
  }
  agregarTarea(): void {
    if (this.nuevaTarea()) {
      this._tareasService.agregarTarea(this.nuevaTarea());
      this.listaTareas.set(this._tareasService.getTareas());
      this.nuevaTarea.set('');
    }
  }
  eliminarTarea(index: number): void {
    this._tareasService.eliminarTarea(index);
    this.listaTareas.set(this._tareasService.getTareas());
  }
}
