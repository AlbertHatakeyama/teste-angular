import { Injectable } from '@angular/core';
import { Cliente } from '../models/clientes.model';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

    private storageKey = 'clientes';

    constructor(){}
    
    getClientes(): Cliente[] {
        return JSON.parse(
            localStorage.getItem(this.storageKey) || '[]'
        );
    }

    saveClientes(clientes: Cliente[]): void {
        localStorage.setItem(
            this.storageKey,
            JSON.stringify(clientes)
        );
    }

    add(cliente: Cliente): void {

        const clientes = this.getClientes();

         cliente.id = Date.now();

        clientes.push(cliente);

        this.saveClientes(clientes);
    }
    
    delete(id: number): void {

        const clientes = this.getClientes()

        .filter(c => c.id !== id);

        this.saveClientes(clientes);
    }

    getById(id: number): Cliente | undefined {

    return this.getClientes()

      .find(c => c.id === id);

    }

    update(clienteAtualizado: Cliente): void {
        
        const clientes = this.getClientes();

        const index = clientes.findIndex(
            c => c.id === clienteAtualizado.id
        );

        if (index !== -1) {

            clientes[index] = clienteAtualizado;

            this.saveClientes(clientes);
            
        }

    }

}