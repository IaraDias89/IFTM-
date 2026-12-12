# Web Estática — 1º Período

Atividades da disciplina de **Web Estática (PWE)** do curso de Tecnologia em Sistemas para Internet do IFTM – Campus Uberlândia Centro.

A pasta reúne as listas de exercícios de **HTML e CSS** e o **projeto final: Universo dos Livros**, um site sobre a história da escrita, bibliotecas famosas e livros marcantes.

**Autora:** Iara Dias

🔗 **Páginas publicadas:** https://iaradias89.github.io/IFTM-/1°PeriodoWebEstatico/ seguido do caminho da página, por exemplo `ProjetoFinalPWE/index.html`.

---

## Projeto final — Universo dos Livros

Site de **5 páginas** feito só com HTML e CSS, com menu de navegação em todas as páginas.

| Página | Arquivo | Conteúdo |
|---|---|---|
| Home | `index.html` | Apresentação do site, com cartões que levam às outras seções |
| História | `historia.html` | A origem da escrita humana, dos papiros aos grandes manuscritos e a revolução de Gutenberg |
| Biblioteca | `biblioteca.html` | Bibliotecas famosas, como o Real Gabinete Português de Leitura, a Nova Biblioteca de Alexandria e a antiga biblioteca do Trinity College |
| Livros | `livros.html` | Obras como *1984*, *O Senhor dos Anéis*, *Dom Casmurro* e *A Rosa do Povo* |
| Sugestões | `sugestoes.html` | Formulário para enviar uma indicação literária |

### O que foi aplicado

- Estrutura semântica de HTML5 com `nav`, `header`, `footer` e `section`
- Menu de navegação repetido em todas as páginas
- **Formulário** com campos de nome, e-mail, tipo de sugestão (`select`), título da obra e motivo (`textarea`), com validação `required` e botões de enviar e limpar
- Layout com **Flexbox** e efeitos de `:hover` e `transition`
- **Responsividade** com `@media` para telas a partir de 768 px

> O formulário envia para a própria `index.html` (método GET). Como é um site estático, a sugestão não é gravada em lugar nenhum.

---

## Listas de exercícios

| Pasta | Tema |
|---|---|
| `lista01` | Primeira página HTML |
| `lista02` | Imagens e meta tags |
| `lista04` | Página pessoal |
| `lista05` | Página sobre a cidade de Uberlândia |
| `lista05b` | Currículo |
| `lista06`, `lista07` | Exercícios de HTML |
| `lista09` | Estrutura semântica (`header`, `nav`, `section`, `article`, `footer`) |
| `lista10` | Página do IFTM |
| `lista11` | Página "Aprenda Web Design na Prática" |
| `lista12` | Página institucional com duas páginas (`index.html` e `pagina02.html`) |
| `lista13` | Exercício de CSS |
| `lista14` | Três situações práticas (`exercicio01` a `exercicio03`) |
| `lista15` | Menu e efeitos de `:hover` com Flexbox |
| `lista16` | Simulado 1 (layout com Flexbox e `@media`) |
| `lista17` | Simulado 2 (layout com Flexbox e `@media`) |

## Estrutura de pastas

```text
1°PeriodoWebEstatico/
├── ProjetoFinalPWE/
│   ├── index.html
│   ├── historia.html
│   ├── biblioteca.html
│   ├── livros.html
│   ├── sugestoes.html
│   ├── css/style.css
│   └── imagens/
├── lista01/ ... lista17/
```

## Como executar

Não precisa instalar nada. Baixe o repositório e abra o `index.html` da pasta desejada no navegador. Para ver o projeto final, abra `ProjetoFinalPWE/index.html`.

## Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
