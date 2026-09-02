import { Component } from '@angular/core';

@Component({
  selector: 'app-imagem-dinamica',
  standalone: false,
  templateUrl: './imagem-dinamica.html',
  styleUrl: './imagem-dinamica.css',
})
export class ImagemDinamica {
  imagemProduto = 'https://placehold.co/300x200?text=Teclado';
  descricaoImagem = 'Teclado mecânico RGB';
}
