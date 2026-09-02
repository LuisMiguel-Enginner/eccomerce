import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ExerciciosHome } from './exercicios-home/exercicios-home';
import { ApresentacaoUsuario } from './ex01-apresentacao-usuario/apresentacao-usuario';
import { CalculandoInterpolation } from './ex02-calculando-interpolation/calculando-interpolation';
import { ImagemDinamica } from './ex03-imagem-dinamica/imagem-dinamica';
import { BotaoHabilitado } from './ex04-botao-habilitado/botao-habilitado';
import { ContadorCurtidas } from './ex05-contador-curtidas/contador-curtidas';
import { ContadorCompleto } from './ex06-contador-completo/contador-completo';
import { NomeTempoReal } from './ex07-nome-tempo-real/nome-tempo-real';
import { CadastroProduto } from './ex08-cadastro-produto/cadastro-produto';
import { ControleEstoque } from './ex09-controle-estoque/controle-estoque';
import { LoginSimulado } from './ex10-login-simulado/login-simulado';
import { CarrinhoCompras } from './ex11-carrinho-compras/carrinho-compras';
import { DesafioMatricula } from './ex12-desafio-matricula/desafio-matricula';

const routes: Routes = [
  { path: '', component: ExerciciosHome },
  { path: 'exercicio-1', component: ApresentacaoUsuario },
  { path: 'exercicio-2', component: CalculandoInterpolation },
  { path: 'exercicio-3', component: ImagemDinamica },
  { path: 'exercicio-4', component: BotaoHabilitado },
  { path: 'exercicio-5', component: ContadorCurtidas },
  { path: 'exercicio-6', component: ContadorCompleto },
  { path: 'exercicio-7', component: NomeTempoReal },
  { path: 'exercicio-8', component: CadastroProduto },
  { path: 'exercicio-9', component: ControleEstoque },
  { path: 'exercicio-10', component: LoginSimulado },
  { path: 'exercicio-11', component: CarrinhoCompras },
  { path: 'exercicio-12', component: DesafioMatricula },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExerciciosRoutingModule {}
