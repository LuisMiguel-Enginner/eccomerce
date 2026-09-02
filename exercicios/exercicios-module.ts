import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ExerciciosRoutingModule } from './exercicios-routing-module';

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

@NgModule({
  declarations: [
    ExerciciosHome,
    ApresentacaoUsuario,
    CalculandoInterpolation,
    ImagemDinamica,
    BotaoHabilitado,
    ContadorCurtidas,
    ContadorCompleto,
    NomeTempoReal,
    CadastroProduto,
    ControleEstoque,
    LoginSimulado,
    CarrinhoCompras,
    DesafioMatricula,
  ],
  imports: [CommonModule, FormsModule, ExerciciosRoutingModule],
})
export class ExerciciosModule {}
