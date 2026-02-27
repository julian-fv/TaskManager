import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';

@Component({
  selector: 'sb-task-form',
  standalone: true,
  imports: [FormsModule, ButtonComponent],
  template: `
    <form class="task-form" (ngSubmit)="submit()">
      <input
        class="task-form__input"
        type="text"
        placeholder="Add a new task…"
        [ngModel]="title()"
        (ngModelChange)="title.set($event)"
        name="taskTitle"
        autocomplete="off"
        maxlength="200"
      />
      <sb-button type="submit" [disabled]="!title().trim()">Add task</sb-button>
    </form>
  `,
  styles: `
    .task-form {
      display: flex;
      gap: 0.75rem;
      padding: 1rem;
      border-bottom: 1px solid var(--color-border);
    }

    .task-form__input {
      flex: 1;
      padding: 0.5rem 0.75rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      font-size: 0.9375rem;
      background: var(--color-surface);
      color: var(--color-text-primary);
      outline: none;
      transition: border-color 0.2s;
    }

    .task-form__input:focus {
      border-color: var(--color-accent);
    }

    .task-form__input::placeholder {
      color: var(--color-text-muted);
    }
  `,
})
export class TaskFormComponent {
  readonly taskAdded = output<string>();

  protected title = signal('');

  protected submit(): void {
    const value = this.title().trim();
    if (!value) return;
    this.taskAdded.emit(value);
    this.title.set('');
  }
}
