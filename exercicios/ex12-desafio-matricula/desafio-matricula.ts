import { Component } from '@angular/core';

@Component({
  selector: 'app-desafio-matricula',
  standalone: false,
  templateUrl: './desafio-matricula.html',
  styleUrl: './desafio-matricula.css',
})
export class DesafioMatricula {
  nomeAluno = '';
  disciplinas = 1;
  mensagem = '';

  get nomePreenchido(): boolean {
    return this.nomeAluno.trim() !== '';
  }

  aumentar(): void {
    this.disciplinas++;
  }

  diminuir(): void {
    if (this.disciplinas > 1) {
      this.disciplinas--;
    }
  }

  matricular(): void {
    this.mensagem = `Aluno ${this.nomeAluno} matriculado em ${this.disciplinas} disciplina(s).`;
  }
}
