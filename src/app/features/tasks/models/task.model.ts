export type TaskStatus = 'active' | 'done';
export type TaskFilter = 'all' | 'active' | 'done';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: number;
}
