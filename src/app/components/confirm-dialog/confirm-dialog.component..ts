import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal d-block" tabindex="-1" *ngIf="visivel">
      <div class="modal-dialog">
        <div class="modal-content">

          <div class="modal-header">
            <h5 class="modal-title">Confirmar exclusão</h5>
          </div>

          <div class="modal-body">
            <p>{{ mensagem }}</p>
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="cancelar()">
              Cancelar
            </button>
            <button class="btn btn-danger" (click)="confirmar()">
              Excluir
            </button>
          </div>

        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show" *ngIf="visivel"></div>
  `
})
export class ConfirmDialogComponent {
  @Input() visivel: boolean = false;
  @Input() mensagem: string = 'Deseja realmente excluir este item?';
  @Output() confirmado = new EventEmitter<void>();
  @Output() cancelado = new EventEmitter<void>();

  confirmar(): void { this.confirmado.emit(); }
  cancelar():  void { this.cancelado.emit(); }
}