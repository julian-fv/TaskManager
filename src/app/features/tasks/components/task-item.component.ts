import { Component, input, output } from '@angular/core';
import type { Task } from '../models/task.model';

@Component({
  selector: 'sb-task-item',
  standalone: true,
  template: `
    <div class="task-item" [class.task-item--done]="task().status === 'done'">
      <button
        class="task-item__toggle"
        type="button"
        [attr.aria-label]="task().status === 'done' ? 'Mark as active' : 'Mark as done'"
        (click)="taskToggle.emit(task().id)"
      >
        <span class="task-item__check">
          @if (task().status === 'done') {
            ✓
          }
        </span>
      </button>

      <span class="task-item__title">{{ task().title }}</span>

      <button
        class="task-item__remove"
        type="button"
        aria-label="Remove task"
        (click)="remove.emit(task().id)"
      >
        ✕
      </button>
    </div>
  `,
  styles: `
    .task-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--color-border);
      transition: opacity 0.2s;
    }

    .task-item:last-child {
      border-bottom: none;
    }

    .task-item--done .task-item__title {
      text-decoration: line-through;
      opacity: 0.5;
    }

    .task-item__toggle {
      flex-shrink: 0;
      width: 1.5rem;
      height: 1.5rem;
      border: 2px solid var(--color-border);
      border-radius: 50%;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      color: var(--color-success);
      transition: border-color 0.2s, background 0.2s;
    }

    .task-item--done .task-item__toggle {
      border-color: var(--color-success);
      background: var(--color-success-light);
    }

    .task-item__check {
      line-height: 1;
    }

    .task-item__title {
      flex: 1;
      font-size: 0.9375rem;
      color: var(--color-text-primary);
    }

    .task-item__remove {
      flex-shrink: 0;
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--color-text-muted);
      font-size: 0.75rem;
      padding: 0.25rem;
      opacity: 0;
      transition: opacity 0.15s, color 0.15s;
    }

    .task-item:hover .task-item__remove {
      opacity: 1;
    }

    .task-item__remove:hover {
      color: var(--color-danger);
    }
  `,
})
export class TaskItemComponent {
  readonly task = input.required<Task>();
  readonly taskToggle = output<string>();
  readonly remove = output<string>();
}
