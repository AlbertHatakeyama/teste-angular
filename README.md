# Teste Angular — Gerenciamento de Clientes

## Como executar

1. Clone o repositório
2. Instale as dependências:
## Atenção na hora de clonar o arquivo, não colocar o arquivo dentro de outra pasta ou projetos evitar conflito
```bash
   npm install
```
3. Inicie o servidor de desenvolvimento:
```bash
   npm run start ## ativa a função ng serve do Angular
```
4. Acesse em: `http://localhost:4200`

## Decisões técnicas

Para o desenvolvimento do projeto, utilizei componentes standalone para simplificar a estrutura da aplicação. Os formulários foram criados com Reactive Forms, pois oferecem um controle mais fácil das validações e dos dados informados pelo usuário. Para armazenar as informações, utilizei o localStorage, evitando a necessidade de um backend neste momento. A estilização foi feita com Bootstrap via CDN, permitindo criar uma interface organizada rapidamente. Além disso, reaproveitei o componente ClienteFormComponent para as funcionalidades de cadastro e edição, diferenciando a ação através do parâmetro id da rota.

- **Componentes Standalone**: utilizei componentes standalone para deixar a estrutura mais simples e evitar a criação de módulos desnecessários.
- **Reactive Forms**: escolhi usar Reactive Forms porque facilitam o controle dos campos do formulário e das validações.
  de validações e estado do formulário.
- **localStorage**: utilizei o localStorage para salvar os dados localmente, sem precisar criar um backend. A lógica de acesso aos dados ficou centralizada no ClienteService.
- **Bootstrap**: para criar uma interface mais organizada e responsiva de forma rápida.
- **Reaproveitamento de componente**: o mesmo `ClienteFormComponent`
  utilizado tanto para cadastrar quanto para editar clientes. A identificação da ação é feita através do parâmetro `:id` recebido pela rota.

## Possíveis melhorias com mais tempo

-- Validação de CPF/CNPJ com algoritmo real	Evitar documentos falsos ou digitados incorretamente, garantindo integridade dos dados
-- Hierarquia de usuários (perfis)	Permitir diferentes níveis de acesso, como administrador e operador, aumentando a segurança
-- Verificação de e-mail por código	Confirmar que o e-mail informado é real antes de ativar o cadastro
-- Paginação na listagem	Melhorar a performance e usabilidade quando houver grande volume de clientes
-- Testes unitários com Jasmine/Karma	Garantir que as regras de negócio funcionem corretamente e facilitar manutenção futura
-- Feedback visual com toasts/snackbars	Informar ao usuário o resultado de cada ação (cadastro, edição, exclusão) de forma não intrusiva
-- Integração com API REST real	Substituir o localStorage por um backend real, permitindo multi-usuários e persistência segura



# TesteAngular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.12.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
