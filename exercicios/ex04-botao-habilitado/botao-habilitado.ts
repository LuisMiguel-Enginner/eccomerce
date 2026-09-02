import { Component } from '@angular/core';

@Component({
  selector: 'app-botao-habilitado',
  standalone: false,
  templateUrl: './botao-habilitado.html',
  styleUrl: './botao-habilitado.css',
})
export class BotaoHabilitado {
  formularioValido = false;

  alternarValidade(): void {
    this.formularioValido = !this.formularioValido;
  }
}
