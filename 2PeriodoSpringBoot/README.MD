# Spring Boot — Sorteio de Números

Primeira aplicação web em **Java com Spring Boot** da disciplina do 2º período do curso de Tecnologia em Sistemas para Internet do IFTM – Campus Uberlândia Centro.

A aplicação **sorteia 6 números de 1 a 60, sem repetição**, e mostra o resultado em uma página feita com **Thymeleaf**.

**Autora:** Iara Dias

---

## Tecnologias

| Item | Versão / uso |
|---|---|
| Java | 21 |
| Spring Boot | 4.1.0 |
| Spring Web MVC | Controladores e rotas |
| Thymeleaf | Páginas HTML dinâmicas |
| Spring Boot DevTools | Apoio ao desenvolvimento |
| Maven (wrapper) | Gerenciamento e execução do projeto |

## Rotas

| Rota | O que faz |
|---|---|
| `/sorteio` | Abre a página de resultado, ainda sem números |
| `/gerarnumeros` | Sorteia 6 números e mostra a lista na página de resultado |

## Como funciona

1. A classe `DemoApplication` inicia a aplicação com `@SpringBootApplication`.
2. O `SorteioController`, marcado com `@Controller`, atende as rotas com `@GetMapping`.
3. Em `/gerarnumeros`, um laço sorteia números com `Random` (`nextInt(60) + 1`) e só aceita o número se ele ainda não estiver na lista.
4. A lista vai para a página pelo objeto `Model`, e o Thymeleaf mostra cada número com `th:each`.

## Estrutura do projeto

```text
2PeriodoSpringBoot/
├── pom.xml
├── mvnw / mvnw.cmd
└── src/
    ├── main/
    │   ├── java/com/iara/lista01/demo/
    │   │   ├── DemoApplication.java
    │   │   └── SorteioController.java
    │   └── resources/
    │       ├── application.properties
    │       ├── static/images/imagem.png
    │       └── templates/
    │           ├── index.html
    │           └── resultado.html
    └── test/java/com/iara/lista01/demo/
        └── DemoApplicationTests.java
```

## Como executar

**Pré-requisito:** Java 21 instalado.

```bash
# Linux ou macOS
./mvnw spring-boot:run

# Windows
mvnw.cmd spring-boot:run
```

Depois acesse no navegador:

- http://localhost:8080/sorteio
- http://localhost:8080/gerarnumeros

Também é possível abrir a pasta no **IntelliJ**, **VS Code** ou **Eclipse** e executar a classe `DemoApplication`.

> Esta aplicação precisa de um servidor Java. Ela **não funciona no GitHub Pages**, só localmente.

## Observação

A página `templates/index.html` (com a imagem e o botão "Sortear números") existe, mas ainda não há uma rota para `/`. Para abri-la pela raiz do site, falta adicionar no controlador um método com `@GetMapping("/")` que retorne `"index"`.

## Conceitos aplicados

- Padrão MVC (controlador, modelo e visão)
- Anotações `@Controller` e `@GetMapping`
- Envio de dados para a página com `Model`
- Thymeleaf: `th:each`, `th:if`, `th:text`, `th:src` e `th:action`
- Arquivos estáticos em `static/`
- Coleções (`List`, `ArrayList`) e geração de números aleatórios
