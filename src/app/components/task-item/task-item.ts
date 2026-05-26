import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-item.html'
})
export class TaskItemComponent {
  // Recibe el objeto de la tarea desde el componente padre (app.component)
  @Input() task!: Task;
  
  // Evento para avisar que queremos eliminar esta tarea
  @Output() taskDeleted = new EventEmitter<number>();
  
  onDelete() {
    this.taskDeleted.emit(this.task.id);
  }
}
