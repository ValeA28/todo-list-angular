import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from './models/task';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskItemComponent } from './components/task-item/task-item';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskFormComponent, TaskItemComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  tasks: Task[] = [];
  filterStatus: 'all' | 'pending' | 'completed' = 'all';
  filterPriority: 'all' | 'baja' | 'media' | 'alta' = 'all';

  handleTaskCreated(eventData: { title: string, priority: 'baja' | 'media' | 'alta' }) {
    const newTask: Task = {
      id: Date.now(),
      title: eventData.title,
      completed: false,
      createdAt: new Date(),
      priority: eventData.priority // <-- Acá se le asigna la prioridad correctamente
    };
    this.tasks.push(newTask);
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  clearCompleted() {
    this.tasks = this.tasks.filter(task => !task.completed);
  }

  clearAll() {
    this.tasks = [];
  }

  get filteredTasks(): Task[] {
    return this.tasks.filter(task => {
      const matchStatus = 
        this.filterStatus === 'all' || 
        (this.filterStatus === 'pending' && !task.completed) || 
        (this.filterStatus === 'completed' && task.completed);

      const matchPriority = 
        this.filterPriority === 'all' || 
        task.priority === this.filterPriority;

      return matchStatus && matchPriority;
    });
  }

  get totalTasks(): number { return this.tasks.length; }
  get completedTasks(): number { return this.tasks.filter(task => task.completed).length; }
  get pendingTasks(): number { return this.tasks.filter(task => !task.completed).length; }
  get progressPercentage(): number {
    if (this.totalTasks === 0) return 0;
    return Math.round((this.completedTasks / this.totalTasks) * 100);
  }
}