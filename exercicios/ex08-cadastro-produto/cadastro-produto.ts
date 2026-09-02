import { Component } from '@angular/core';

@Component({
  selector: 'app-cadastro-produto',
  standalone: false,
  templateUrl: './cadastro-produto.html',
  styleUrl: './cadastro-produto.css',
})
export class CadastroProduto {
  produto = 'Mouse Gamer';
  preco = 150;
  quantidade = 2;

  get total(): number {
    return this.preco * this.quantidade;
  }
}
