import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClienteService } from '../../../services/cliente.service';
import { Cliente } from '../../../models/clientes.model';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cliente-form.html',
  styleUrl: './cliente-form.css'
})
export class ClienteFormComponent implements OnInit {
  form!: FormGroup;
  isEdicao = false;
  clienteId?: number;

  constructor(
    private fb: FormBuilder,
    private clienteService: ClienteService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nome:     ['', Validators.required],
      email:    ['', [Validators.required, Validators.email]],
      cpfCnpj:  ['', Validators.required],
      status:   [true, Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdicao = true;
      this.clienteId = +id;
      const cliente = this.clienteService.getById(this.clienteId);
      if (cliente) {
        this.form.patchValue(cliente);
      }
    }
  }

  get f() {
    return this.form.controls;
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dados = this.form.value as Cliente;

    if (this.isEdicao && this.clienteId) {
      dados.id = this.clienteId;
      this.clienteService.update(dados);
    } else {
      this.clienteService.add(dados);
    }

    this.router.navigate(['/clientes']);
  }

  cancelar(): void {
    this.router.navigate(['/clientes']);
  }
}