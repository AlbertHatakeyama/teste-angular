import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [ngClass]="ativo ? 'bg-success' : 'bg-secondary'">
      {{ ativo ? 'Ativo' : 'Inativo' }}
    </span>
  `
})
export class StatusBadgeComponent {
  @Input() ativo: boolean = true;
}