import { Component } from '@angular/core';

@Component({
  selector: 'app-carrinho-compras',
  standalone: false,
  templateUrl: './carrinho-compras.html',
  styleUrl: './carrinho-compras.css',
})
export class CarrinhoCompras {
  nomeProduto = 'Mouse Gamer';
  preco = 120;
  quantidade = 1;
  mensagem = '';

  get total(): number {
    return this.preco * this.quantidade;
  }

  aumentar(): void {
    this.quantidade++;
  }

  diminuir(): void {
    if (this.quantidade > 1) {
      this.quantidade--;
    }
  }

  adicionarAoCarrinho(): void {
    this.mensagem = `${this.quantidade}x ${this.nomeProduto} adicionado(s) ao carrinho.`;
  }
}
