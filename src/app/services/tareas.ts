import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Tareas {
  
  private localStorageKey = 'listaTareas';

  getTareas(): string[] {
    const tareas = localStorage.getItem(this.localStorageKey);
    return tareas ? JSON.parse(tareas) : [];
  }
  agregarTarea(tarea: string): void {
    const tareas = this.getTareas();
    tareas.push(tarea);
    localStorage.setItem(this.localStorageKey, JSON.stringify(tareas));
  }
  eliminarTarea(index: number): void {
    const tareas = this.getTareas();
    tareas.splice(index, 1);
    localStorage.setItem(this.localStorageKey, JSON.stringify(tareas));
  }
  
}
