import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.html'
})
export class TaskFormComponent {
  newTaskTitle: string = '';
  taskPriority: 'baja' | 'media' | 'alta' = 'baja'; // <-- Prioridad por defecto

  // Ahora el evento emite un objeto con el titulo y la prioridad
  @Output() taskCreated = new EventEmitter<{ title: string, priority: 'baja' | 'media' | 'alta' }>();

  submitTask() {
    if (this.newTaskTitle.trim() === '') return;
    
    this.taskCreated.emit({
      title: this.newTaskTitle,
      priority: this.taskPriority
    });

    this.newTaskTitle = '';
    this.taskPriority = 'baja'; 
  }
}
