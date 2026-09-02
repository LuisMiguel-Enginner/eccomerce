import { Component } from '@angular/core';

@Component({
  selector: 'app-controle-estoque',
  standalone: false,
  templateUrl: './controle-estoque.html',
  styleUrl: './controle-estoque.css',
})
export class ControleEstoque {
  nomeProduto = 'Produto genérico';
  estoque = 0;

  aumentar(): void {
    this.estoque++;
  }

  diminuir(): void {
    if (this.estoque > 0) {
      this.estoque--;
    }
  }
}
