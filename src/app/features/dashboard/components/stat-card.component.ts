import { Component, input } from '@angular/core';
import type { DashboardStat } from '../models/stat.model';

@Component({
  selector: 'sb-stat-card',
  standalone: true,
  template: `
    <div class="stat-card">
      <span class="stat-card__value">{{ stat().value }}</span>
      <span class="stat-card__label">{{ stat().label }}</span>
      <span class="stat-card__description">{{ stat().description }}</span>
    </div>
  `,
  styles: `
    .stat-card {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding: 1.25rem 1.5rem;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
    }

    .stat-card__value {
      font-size: 2rem;
      font-weight: 700;
      color: var(--color-accent);
      line-height: 1;
    }

    .stat-card__label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-text-primary);
    }

    .stat-card__description {
      font-size: 0.8125rem;
      color: var(--color-text-muted);
    }
  `,
})
export class StatCardComponent {
  readonly stat = input.required<DashboardStat>();
}
