export interface TaskItem {
  id?: number;
  title: string;
  description?: string;
  status: 'ToDo' | 'InProgress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate?: string;
  createdAt?: string;
  updatedAt?: string;
}