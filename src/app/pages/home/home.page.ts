import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { LivrosService } from '../../services/livros.service';
import { Livro } from '../../models/livro';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnDestroy {
  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;
  carregando: boolean = false;
  mensagemErro: string = '';
  private inscricao: Subscription | null = null;

  constructor(private livrosService: LivrosService) {}

  /**
   * Dispara a consulta à PotterAPI somente após o clique no botão "Buscar Livros".
   */
  buscarLivros(): void {
    this.carregando = true;
    this.mensagemErro = '';

    if (this.inscricao) {
      this.inscricao.unsubscribe();
    }

    this.inscricao = this.livrosService.getLivros().subscribe({
      next: (dados) => {
        this.livros = dados;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao consultar PotterAPI:', erro);
        this.mensagemErro = 'Não foi possível carregar a lista de livros. Verifique sua conexão e tente novamente.';
        this.carregando = false;
      }
    });
  }

  /**
   * Atualiza a propriedade livroSelecionado ao clicar em um item da lista.
   * Evita duplicação de dados e atualiza o card de detalhes imediatamente.
   */
  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;
  }

  ngOnDestroy(): void {
    if (this.inscricao) {
      this.inscricao.unsubscribe();
    }
  }
}
