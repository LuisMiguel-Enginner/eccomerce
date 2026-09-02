import { Component } from '@angular/core';

@Component({
  selector: 'app-apresentacao-usuario',
  standalone: false,
  templateUrl: './apresentacao-usuario.html',
  styleUrl: './apresentacao-usuario.css',
})
export class ApresentacaoUsuario {
  nome = 'Carlos';
  idade = 25;
  curso = 'Sistemas de Informação';
}
