import { Component, input } from '@angular/core';

@Component({
  selector: 'sb-button',
  standalone: true,
  template: `
    <button
      class="btn"
      [class.btn--secondary]="variant() === 'secondary'"
      [type]="type()"
      [disabled]="disabled()"
    >
      <ng-content />
    </button>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.375rem;
      padding: 0.5rem 1rem;
      border: 1px solid var(--color-accent);
      border-radius: var(--radius-sm);
      background: var(--color-accent);
      color: #fff;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s, opacity 0.15s;
      text-decoration: none;
    }

    .btn:hover:not(:disabled) {
      background: var(--color-accent-dark);
      border-color: var(--color-accent-dark);
    }

    .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .btn--secondary {
      background: transparent;
      color: var(--color-accent);
    }

    .btn--secondary:hover:not(:disabled) {
      background: var(--color-accent-light);
    }
  `,
})
export class ButtonComponent {
  readonly variant = input<'primary' | 'secondary'>('primary');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
}
