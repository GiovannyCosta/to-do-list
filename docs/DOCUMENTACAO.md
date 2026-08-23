# Documentação técnica / Technical documentation

## Português

### Organização

- `main.js`: conecta a interface aos módulos e controla os eventos.
- `tarefas.js`: contém funções puras para criar, alterar, excluir, filtrar e resumir tarefas.
- `armazenamento.js`: lê e grava tarefas e idioma no `localStorage`.
- `traducoes.js`: concentra todos os textos em português e inglês.

Separar a lógica permite estudar cada responsabilidade e testar as regras sem abrir o navegador.

### Manutenção e evolução — como testar

Execute `npm test` na raiz. Os testes validam criação, conclusão, exclusão, limpeza, filtros e cálculo do progresso. Para adicionar um cenário, importe a função desejada em `tests/tarefas.test.js`, prepare os dados e compare o resultado com `assert.equal` ou `assert.deepEqual`.

Teste manualmente no navegador a troca de idioma, persistência após atualizar a página, navegação por teclado e larguras de 320px, 768px e 1440px.

## English

### Organization

- `main.js`: connects the interface to the modules and handles events.
- `tarefas.js`: pure functions for creating, toggling, deleting, filtering, and summarizing tasks.
- `armazenamento.js`: reads and writes tasks and language preferences in `localStorage`.
- `traducoes.js`: stores all Portuguese and English interface strings.

### Maintenance and testing

Run `npm test` from the project root. The tests cover task creation, completion, deletion, cleanup, filters, and progress calculations. Browser checks should cover language switching, persistence, keyboard navigation, and responsive widths.
