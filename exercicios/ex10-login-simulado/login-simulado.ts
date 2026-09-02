import { Component } from '@angular/core';

@Component({
  selector: 'app-login-simulado',
  standalone: false,
  templateUrl: './login-simulado.html',
  styleUrl: './login-simulado.css',
})
export class LoginSimulado {
  usuario = '';
  senha = '';
  mensagem = '';

  get camposPreenchidos(): boolean {
    return this.usuario.trim() !== '' && this.senha.trim() !== '';
  }

  entrar(): void {
    this.mensagem = `Bem-vindo, ${this.usuario}!`;
  }
}
