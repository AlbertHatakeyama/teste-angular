import { Component, OnInit } from "@angular/core";
import { Route, Router } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Cliente } from "../../../models/clientes.model";
import { ClienteService } from "../../../services/cliente.service";



@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cliente-list.html',
  styleUrl: './cliente-list.css'
})

export class ClienteListComponent {
  clientes: Cliente[] = [];
  filtro: string = '';

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) {}
  ngOnInit(): void{
    this.carregarClientes();
  }
  carregarClientes(): void {
    this.clientes = this.clienteService.getClientes();
  }

  get clientesFiltrados(): Cliente[] {
    const termo = this.filtro.toLowerCase();
    return this.clientes.filter(c =>
      c.nome.toLowerCase().includes(termo) ||
      c.email.toLowerCase().includes(termo)
    );
  }

  novoCliente(): void {
    this.router.navigate(['/clientes/novo']);
  }

  editar(id: number): void {
    this.router.navigate(['/clientes/editar', id]);
  }

  excluir(id: number): void {
    if (confirm('Deseja realmente excluir este cliente?')) {
      this.clienteService.delete(id);
      this.carregarClientes();
    }
  }
}
