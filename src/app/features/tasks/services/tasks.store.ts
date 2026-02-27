import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { StorageService } from '@core/services/storage.service';
import type { Task, TaskFilter, TaskStatus } from '../models/task.model';

const STORAGE_KEY = 'signal-board:tasks';

@Injectable({ providedIn: 'root' })
export class TasksStore {
  private readonly storage = inject(StorageService);

  private readonly _tasks = signal<Task[]>([]);
  private readonly _filter = signal<TaskFilter>('all');

  readonly tasks = this._tasks.asReadonly();
  readonly filter = this._filter.asReadonly();

  readonly filteredTasks = computed(() => {
    const f = this._filter();
    const all = this._tasks();
    if (f === 'all') return all;
    return all.filter((t) => t.status === f);
  });

  readonly stats = computed(() => {
    const all = this._tasks();
    return {
      total: all.length,
      active: all.filter((t) => t.status === 'active').length,
      done: all.filter((t) => t.status === 'done').length,
    };
  });

  constructor() {
    const persisted = this.storage.get<Task[]>(STORAGE_KEY);
    if (persisted?.length) {
      this._tasks.set(persisted);
    }

    effect(() => {
      this.storage.set(STORAGE_KEY, this._tasks());
    });
  }

  addTask(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;

    const task: Task = {
      id: crypto.randomUUID(),
      title: trimmed,
      status: 'active',
      createdAt: Date.now(),
    };

    this._tasks.update((tasks) => [task, ...tasks]);
  }

  toggleTask(id: string): void {
    this._tasks.update((tasks) =>
      tasks.map((t) =>
        t.id === id
          ? { ...t, status: (t.status === 'active' ? 'done' : 'active') as TaskStatus }
          : t
      )
    );
  }

  removeTask(id: string): void {
    this._tasks.update((tasks) => tasks.filter((t) => t.id !== id));
  }

  setFilter(filter: TaskFilter): void {
    this._filter.set(filter);
  }

  clearDone(): void {
    this._tasks.update((tasks) => tasks.filter((t) => t.status === 'active'));
  }
}
