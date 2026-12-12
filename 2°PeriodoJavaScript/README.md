# JavaScript Básico — 2º Período

Repositório das atividades da disciplina de **JavaScript Básico** do curso de **Tecnologia em Sistemas para Internet** do IFTM – Campus Uberlândia Centro.

A pasta reúne as listas de exercícios feitas ao longo do semestre e o **projeto final: um Jogo da Memória** com login, cadastro e níveis de dificuldade.

**Autora:** Iara Dias
**Disciplina:** JavaScript Básico — Prof. Wilton de Paula Filho

---

## Projeto final — Jogo da Memória

Jogo web feito apenas com **HTML, CSS e JavaScript puro** (sem bibliotecas nem backend). O jogador cria uma conta, faz login e joga contra o relógio.

🔗 **Jogar online:** https://iaradias89.github.io/IFTM-/2°PeriodoJavaScript/ProjetoFinal-Jogo/index.html

### Funcionalidades

- **Cadastro** de jogador com validações:
  - todos os campos obrigatórios;
  - nome de usuário com no mínimo 3 caracteres;
  - senha com no mínimo 4 caracteres;
  - confirmação de senha igual à senha;
  - nome de usuário único (sem diferenciar maiúsculas de minúsculas).
- **Login** que confere usuário e senha e só então libera a página do jogo.
- **Página do jogo protegida:** quem abrir `jogo.html` sem estar logado é redirecionado para o login.
- **Três níveis de dificuldade:**

  | Nível | Pares | Colunas | Tempo |
  |---|---|---|---|
  | Fácil | 6 | 4 | 90 s |
  | Médio | 8 | 4 | 100 s |
  | Difícil | 12 | 6 | 120 s |

- **Controles Play, Pause e Stop**, com os botões habilitados ou desabilitados conforme o estado do jogo (`parado`, `jogando`, `pausado`).
- **Painel** com tempo restante (em contagem regressiva), número de jogadas e pares encontrados.
- **Vitória e derrota:** ao encontrar todos os pares aparece o tempo gasto e as jogadas; se o tempo acabar, o jogo avisa e reinicia o tabuleiro.
- **Alerta visual no tempo:** o cronômetro muda de aparência nos últimos 10 segundos.
- **Cartas embaralhadas** a cada partida (algoritmo de Fisher-Yates).
- **Símbolo reserva:** se a imagem de uma carta não carregar, o jogo mostra um símbolo (☽, ☀, ✦, ∞...) no lugar.
- **Alertas personalizados** criados com DOM, em vez do `alert()` do navegador.

### Como o código está organizado

| Arquivo | Responsabilidade |
|---|---|
| `index.html` + `js/login.js` | Tela de login |
| `cadastro.html` + `js/cadastro.js` | Tela de cadastro de novo jogador |
| `jogo.html` + `js/jogo.js` | Tela do jogo e toda a lógica da partida |
| `js/comum.js` | Funções compartilhadas: `mostrarAlerta`, `lerUsuarios`, `salvarUsuarios` |
| `css/style.css` | Estilos de todas as telas |
| `img/` | Imagens das cartas e o verso da carta |

### Conceitos de JavaScript aplicados

- Manipulação do DOM (`getElementById`, `createElement`, `appendChild`, `classList`, `dataset`)
- Eventos (`submit`, `click`, `change`) e `preventDefault`
- `localStorage` com `JSON.stringify` / `JSON.parse`
- Temporizadores com `setInterval`, `clearInterval` e `setTimeout`
- Arrays e métodos como `forEach`, `find`, `some`, `slice` e spread (`...`)
- Funções, funções de callback e arrow functions
- Controle de estado do jogo com variáveis e condicionais
- Validação de formulário

### Como os dados são guardados

Não existe servidor nem banco de dados. Tudo fica no `localStorage` do navegador:

- `usuarios`: objeto JSON com os pares nome de usuário → senha;
- `usuarioLogado`: nome do jogador com sessão ativa (removido ao clicar em **Sair**).

> ⚠️ **Aviso:** as senhas ficam em texto puro no navegador. Isso serve apenas para fins didáticos. Em um sistema real, a autenticação deve ser feita em um servidor, com senhas protegidas por hash.

### Como executar localmente

1. Baixe ou clone o repositório.
2. Abra a pasta `2°PeriodoJavaScript/ProjetoFinal-Jogo`.
3. Abra o arquivo `index.html` no navegador (ou use a extensão *Live Server* do VS Code).
4. Clique em **Cadastre-se aqui**, crie um jogador, faça login e clique em **Play**.

Como os dados ficam no `localStorage`, cada navegador (e cada endereço) tem seus próprios jogadores cadastrados.

---

## Listas de exercícios e atividades

Cada exercício tem a própria pasta com `index.html` e `js/script.js`. Cada lista tem uma página de links (`LinkLista`, `linklista02` etc.) para abrir os exercícios.

| Atividade | Conteúdo |
|---|---|
| `lista01` | Exercícios 01 a 10 de JavaScript básico (entrada e saída com `prompt` e `alert`, variáveis e concatenação, condicionais) |
| `lista02` | Exercícios 01 a 11 e dois extras |
| `lista03` | Exercícios 01 a 07 |
| `lista04` | Exercícios 01 a 09 |
| `lista05` | Simulado com duas páginas (`menu.html` e `felino.html`) que trocam dados pelo `localStorage` |
| `Lista06` | Exercícios 01 a 05 |
| `lista07` | Validação de formulário com **expressões regulares** (data de nascimento, CPF, matrícula e outros campos), com máscara via `jMaskWiFi` |
| `slideshow` | Apresentação de slides de carros com `setInterval` e **módulos ES** (`import` / `export`) |

🔗 **Páginas publicadas:** os exercícios estão disponíveis em `https://iaradias89.github.io/IFTM-/2°PeriodoJavaScript/` seguido do caminho do exercício, por exemplo `lista01/exercicio01/index.html`.

> O `slideshow` usa módulos ES (`import`). Para rodar localmente, abra por um servidor (como o *Live Server*), pois módulos não funcionam abrindo o arquivo direto pelo navegador.

---

## Estrutura de pastas

```text
2°PeriodoJavaScript/
├── README.md
├── ProjetoFinal-Jogo/
│   ├── index.html          # login
│   ├── cadastro.html
│   ├── jogo.html
│   ├── css/style.css
│   ├── img/                # cartas e verso
│   └── js/
│       ├── comum.js
│       ├── login.js
│       ├── cadastro.js
│       └── jogo.js
├── lista01/ ... lista05/
├── Lista06/
├── lista07/
└── slideshow/
```

## Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222?logo=github&logoColor=white)
