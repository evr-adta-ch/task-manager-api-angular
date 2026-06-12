import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../models/task-item';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  task: TaskItem = {
    title: '',
    description: '',
    status: 'ToDo',
    priority: 'Medium'
  };

  isSubmitting = false;

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  createTask(): void {
    if (!this.task.title.trim()) {
      alert('Le titre est obligatoire.');
      return;
    }

    this.isSubmitting = true;

    const taskToCreate: TaskItem = {
      title: this.task.title,
      description: this.task.description,
      status: this.task.status,
      priority: this.task.priority
    };

    if (this.task.dueDate && this.task.dueDate.trim() !== '') {
      taskToCreate.dueDate = this.task.dueDate;
    }

    this.taskService.createTask(taskToCreate).subscribe({
      next: (createdTask) => {
        console.log('Tâche créée :', createdTask);
        this.isSubmitting = false;

        // Redirection vers la liste après création
        this.router.navigateByUrl('/tasks');
      },
      error: (error) => {
        this.isSubmitting = false;
        console.error('Erreur lors de la création de la tâche', error);
        alert('Erreur lors de la création de la tâche.');
      }
    });
  }
}