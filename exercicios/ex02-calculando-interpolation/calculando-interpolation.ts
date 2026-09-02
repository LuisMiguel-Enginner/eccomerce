import { Component } from '@angular/core';

@Component({
  selector: 'app-calculando-interpolation',
  standalone: false,
  templateUrl: './calculando-interpolation.html',
  styleUrl: './calculando-interpolation.css',
})
export class CalculandoInterpolation {
  produto = 'Teclado';
  preco = 150;
  quantidade = 3;
}
