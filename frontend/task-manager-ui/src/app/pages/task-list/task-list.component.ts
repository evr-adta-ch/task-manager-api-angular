import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../models/task-item';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: TaskItem[] = [];
  filteredTasks: TaskItem[] = [];

  selectedStatus = 'All';
  selectedPriority = 'All';

  isLoading = false;
  errorMessage = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    console.log('TaskListComponent chargé');
    this.loadTasks();
  }

  loadTasks(): void {
    console.log('Début chargement des tâches');

    this.isLoading = true;
    this.errorMessage = '';

    this.taskService.getTasks()
      .pipe(
        finalize(() => {
          console.log('Fin du chargement');
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (data) => {
          console.log('Tâches reçues depuis API :', data);

          this.tasks = data;
          this.filteredTasks = data;

          this.applyFilters();
        },
        error: (error) => {
          console.error('Erreur lors du chargement des tâches :', error);
          this.errorMessage = 'Impossible de charger les tâches.';
        }
      });
  }

  applyFilters(): void {
    this.filteredTasks = this.tasks.filter(task => {
      const statusMatch =
        this.selectedStatus === 'All' || task.status === this.selectedStatus;

      const priorityMatch =
        this.selectedPriority === 'All' || task.priority === this.selectedPriority;

      return statusMatch && priorityMatch;
    });

    console.log('Tâches filtrées :', this.filteredTasks);
  }

  onStatusChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedStatus = select.value;
    this.applyFilters();
  }

  onPriorityChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedPriority = select.value;
    this.applyFilters();
  }

  completeTask(id: number | undefined): void {
    if (!id) return;

    this.taskService.completeTask(id).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (error) => {
        console.error('Erreur lors de la mise à jour de la tâche', error);
      }
    });
  }

  deleteTask(id: number | undefined): void {
    if (!id) return;

    const confirmDelete = confirm('Voulez-vous vraiment supprimer cette tâche ?');

    if (!confirmDelete) return;

    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (error) => {
        console.error('Erreur lors de la suppression de la tâche', error);
      }
    });
  }
}