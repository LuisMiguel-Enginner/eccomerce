import { Component } from '@angular/core';

interface ItemExercicio {
  numero: string;
  titulo: string;
  rota: string;
}

@Component({
  selector: 'app-exercicios-home',
  standalone: false,
  templateUrl: './exercicios-home.html',
  styleUrl: './exercicios-home.css',
})
export class ExerciciosHome {
  exercicios: ItemExercicio[] = [
    { numero: '1', titulo: 'Apresentação do usuário (Interpolation)', rota: 'exercicio-1' },
    { numero: '2', titulo: 'Calculando com Interpolation', rota: 'exercicio-2' },
    { numero: '3', titulo: 'Imagem dinâmica (Property Binding)', rota: 'exercicio-3' },
    { numero: '4', titulo: 'Botão habilitado ou desabilitado', rota: 'exercicio-4' },
    { numero: '5', titulo: 'Contador de curtidas (Event Binding)', rota: 'exercicio-5' },
    { numero: '6', titulo: 'Contador completo', rota: 'exercicio-6' },
    { numero: '7', titulo: 'Nome em tempo real (Two-Way Binding)', rota: 'exercicio-7' },
    { numero: '8', titulo: 'Cadastro de produto', rota: 'exercicio-8' },
    { numero: '9', titulo: 'Controle de estoque', rota: 'exercicio-9' },
    { numero: '10', titulo: 'Login simulado', rota: 'exercicio-10' },
    { numero: '11', titulo: 'Carrinho de compras', rota: 'exercicio-11' },
    { numero: '12', titulo: 'Desafio final — Matrícula em curso', rota: 'exercicio-12' },
  ];
}
