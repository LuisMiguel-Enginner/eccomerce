import { Component } from '@angular/core';

@Component({
  selector: 'app-contador-completo',
  standalone: false,
  templateUrl: './contador-completo.html',
  styleUrl: './contador-completo.css',
})
export class ContadorCompleto {
  quantidade = 0;

  incrementar(): void {
    this.quantidade++;
  }

  decrementar(): void {
    if (this.quantidade > 0) {
      this.quantidade--;
    }
  }
}
