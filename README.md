# Biblioteca de Livros de Harry Potter com Ionic e Angular

Atividade avaliativa de revisão de Desenvolvimento Mobile (AV2).

## 1. Objetivo da Aplicação
Desenvolver uma aplicação mobile com Ionic e Angular (baseada na arquitetura tradicional de **NgModules**, sem utilizar componentes standalone) que consulte a **PotterAPI**, apresente uma listagem dinâmica dos livros da saga Harry Potter e permita ao usuário selecionar qualquer livro da lista para visualizar seus detalhes completos em um card dedicado.

---

## 2. Tecnologias Utilizadas
* **Ionic Framework** (`@ionic/angular` v7)
* **Angular** v17 (Configuração estrita com **NgModules**)
* **TypeScript**
* **HttpClient** (`@angular/common/http`)
* **RxJS** (`Observable` e `subscribe`)
* **PotterAPI**: `https://potterapi-fedeperin.vercel.app/en/books`

---

## 3. Arquitetura e Estrutura de Arquivos

```text
biblioteca-harry-potter/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── livro.ts                  # Interfaces de tipagem da API e da entidade Livro
│   │   ├── services/
│   │   │   └── livros.service.ts         # Serviço centralizado para requisições e extração de ano
│   │   ├── pages/
│   │   │   └── home/
│   │   │       ├── home.module.ts        # Módulo da página Home
│   │   │       ├── home.page.html        # Template com botão, listagem e card de detalhes
│   │   │       ├── home.page.scss        # Estilos temáticos e responsivos
│   │   │       └── home.page.ts          # Lógica do componente e binding
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   └── app.module.ts                 # Módulo principal com HttpClientModule e IonicModule
│   ├── theme/
│   │   └── variables.scss
│   ├── global.scss
│   ├── index.html
│   └── main.ts
├── angular.json
├── ionic.config.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## 4. Requisitos e Regras de Negócio Atendidos

1. **NgModules Obrigatório:** Toda a aplicação foi construída em módulos tradicionais do Angular, sem componentes standalone.
2. **Botão Específico:** Apresenta botão com o texto exato `"Buscar Livros"`.
3. **Consulta sob Demanda:** A consulta à API ocorre estritamente ao clicar no botão.
4. **Listagem Sintética:** Na listagem via `*ngFor`, são exibidos **apenas** o título e o ano de publicação.
5. **Tratamento da Data:** O ano é extraído apropriadamente a partir do campo textual `releaseDate` retornado pela API.
6. **Card de Detalhes:**
   * Oculto antes da seleção.
   * Ao tocar em qualquer livro da lista, o card exibe o título, ano de publicação e a imagem de capa (`cover`).
   * Ao tocar em outro livro, o card é atualizado dinamicamente.
   * Não duplica dados desnecessariamente, referenciando o objeto selecionado.
7. **Estados de Interface:** Indicador de carregamento (`ion-spinner`) ativo durante a requisição e tratamento com mensagem clara em caso de erro de rede.

---

## 5. Passos para Instalação e Execução

### Pré-requisitos
* **Node.js** (versão 18 ou 20 LTS recomendada)
* **Ionic CLI** instalado globalmente:
  ```bash
  npm install -g @ionic/cli
  ```

### Como Executar
1. Clone o repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd biblioteca-harry-potter
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor local:
   ```bash
   ionic serve
   ```
   *A aplicação estará acessível em `http://localhost:8100`.*

---

## 6. Checklist de Avaliação (10,0 Pontos)

- [x] Projeto Ionic + Angular corretamente configurado com NgModules (1,0 pt)
- [x] Uso adequado de componentes e organização do código Angular (1,0 pt)
- [x] Botão “Buscar Livros” dispara a consulta à API (1,0 pt)
- [x] Serviço Angular, HttpClient e tratamento correto da resposta da PotterAPI (2,0 pt)
- [x] Listagem dinâmica contendo apenas título e ano (1,5 pt)
- [x] Seleção de livro e atualização do card de detalhes (1,0 pt)
- [x] Card com título, ano e imagem da capa corretos (1,0 pt)
- [x] Estados de carregamento e erro (0,5 pt)
- [x] Interface Ionic, responsividade e usabilidade (0,5 pt)
- [x] README e entrega do projeto no GitHub (0,5 pt)
