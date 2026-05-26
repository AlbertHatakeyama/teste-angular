// OnInit é um ciclo do Angular — executa código assim que o componente carrega
import { Component, OnInit } from '@angular/core';

// Router permite navegar entre páginas via código
import { Router } from '@angular/router';

// CommonModule habilita diretivas como *ngFor e *ngIf no template
import { CommonModule } from '@angular/common';

// FormsModule habilita o [(ngModel)] para o campo de filtro
import { FormsModule } from '@angular/forms';

// Importando o model (interface que define a estrutura de um cliente)
import { Cliente } from '../../../models/clientes.model';

// Importando o service que gerencia os dados no localStorage
import { ClienteService } from '../../../cliente.service';

// Importando os componentes que criamos em /components
import { StatusBadgeComponent } from '../../../../components/status-badge/status-badge.component.';
import { ConfirmDialogComponent } from '../../../../components/confirm-dialog/confirm-dialog.component.';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  // Declaramos tudo que usamos no template aqui dentro
  imports: [
    CommonModule,
    FormsModule,
    StatusBadgeComponent,
    ConfirmDialogComponent
  ],
  templateUrl: './cliente-list.html',
  styleUrl: './cliente-list.css'
})
export class ClienteListComponent implements OnInit {

  // Lista completa de clientes vinda do localStorage
  clientes: Cliente[] = [];

  // Texto digitado no campo de busca
  filtro: string = '';

  // Controla se o modal de confirmação aparece ou não
  mostrarConfirm = false;

  // Guarda o id do cliente que o usuário quer excluir
  idParaExcluir?: number;

  // Injetamos o service e o router via construtor (injeção de dependência do Angular)
  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) {}

  // ngOnInit roda automaticamente quando o componente é criado
  ngOnInit(): void {
    this.carregarClientes();
  }

  // Busca os clientes salvos no localStorage via service
  carregarClientes(): void {
    this.clientes = this.clienteService.getClientes();
  }

  // Getter que filtra a lista conforme o texto digitado
  // Usado no template com clientesFiltrados
  get clientesFiltrados(): Cliente[] {
    const termo = this.filtro.toLowerCase();
    return this.clientes.filter(c =>
      c.nome.toLowerCase().includes(termo) ||
      c.email.toLowerCase().includes(termo)
    );
  }

  // Navega para a rota de cadastro
  novoCliente(): void {
    this.router.navigate(['/clientes/novo']);
  }

  // Navega para a rota de edição passando o id na URL
  editar(id: number): void {
    this.router.navigate(['/clientes/editar', id]);
  }

  // Abre o modal de confirmação e salva qual cliente será excluído
  excluir(id: number): void {
    this.idParaExcluir = id;
    this.mostrarConfirm = true;
  }

  // Chamado quando o usuário confirma a exclusão no modal
  confirmarExclusao(): void {
    if (this.idParaExcluir) {
      this.clienteService.delete(this.idParaExcluir);
      this.carregarClientes(); // Atualiza a lista após excluir
    }
    this.mostrarConfirm = false;
  }
}