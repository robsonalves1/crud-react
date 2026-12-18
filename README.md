# Gerenciador de Itens

Aplicação simples em React que implementa um CRUD (criar, listar, editar e remover) de nomes de objetos. Os dados ficam em memória, no estado do componente.

## Deploy

A aplicação está publicada na Vercel e pode ser acessada aqui:

**🔗 [crud-react-orpin-gamma.vercel.app](https://crud-react-orpin-gamma.vercel.app/)**

[![Deploy com Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://crud-react-orpin-gamma.vercel.app/)

---


## Funcionalidades

- **Adicionar** um item informando o nome.
- **Listar** todos os itens cadastrados, com uma mensagem quando a lista está vazia.
- **Editar** o nome de um item existente. Ao clicar em "Editar", a página rola até o topo e o campo de nome recebe o foco.
- **Remover** um item da lista.
- **Cancelar** uma edição em andamento sem alterar o item.
- Nomes vazios ou formados só por espaços são ignorados.
- Tema claro e escuro automático, conforme a preferência do sistema.
- Layout responsivo.

## Tecnologias

- [React](https://react.dev/) (com Hooks)
- [Vite](https://vite.dev/) como ferramenta de build e servidor de desenvolvimento
- CSS puro, sem bibliotecas externas

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) instalado (versão LTS recomendada).

```bash
# 1. Instalar as dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

Outros comandos disponíveis no template padrão do Vite:

| Comando           | O que faz                                     |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento          |
| `npm run build`   | Gera a versão de produção na pasta `dist`     |
| `npm run preview` | Serve localmente a versão de produção gerada  |

## Estrutura do projeto

```
.
├── src/
│   ├── App.jsx      # Componente principal com toda a lógica do CRUD
│   ├── App.css      # Estilos da aplicação
│   ├── index.css    # Estilos globais do template do Vite
│   └── main.jsx     # Ponto de entrada, renderiza o <App />
├── index.html
├── package.json
└── README.md
```

## Como o código funciona

Toda a lógica está no componente `App` (`src/App.jsx`).

### Estados

| Estado      | Tipo             | Descrição                                                              |
| ----------- | ---------------- | ---------------------------------------------------------------------- |
| `items`     | `Array`          | Lista de itens. Cada item tem o formato `{ id: number, name: string }` |
| `name`      | `string`         | Valor atual do campo de texto (input controlado)                       |
| `editingId` | `number \| null` | Id do item em edição, ou `null` quando está adicionando um novo        |

### Referência

| Nome       | Descrição                                                                      |
| ---------- | ------------------------------------------------------------------------------ |
| `inputRef` | Referência (`useRef`) ao input `#item-name`, usada para dar foco ao editar     |

### Funções

| Função                | Responsabilidade                                                                                                                 |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `handleSubmit(e)`     | Trata o envio do formulário. Impede o recarregamento da página, ignora nomes vazios e decide entre adicionar ou atualizar.       |
| `addItem(itemName)`   | Cria um novo item com `id` gerado por `Date.now()`, adiciona à lista e limpa o campo.                                            |
| `editItem(item)`      | Entra no modo de edição: guarda o id em `editingId`, preenche o input com o nome, rola a página ao topo e foca o campo.          |
| `updateItem(newName)` | Substitui o nome do item em edição usando `map` e encerra o modo de edição.                                                      |
| `cancelEdit()`        | Sai do modo de edição e limpa o campo.                                                                                           |
| `removeItem(id)`      | Remove o item com `filter`. Se ele estava em edição, cancela a edição.                                                           |

### Fluxo de uso

1. O usuário digita um nome e envia o formulário. Como `editingId` é `null`, o `handleSubmit` chama `addItem`.
2. O usuário clica em **Editar** em um item. O `editItem` preenche o input, e o botão principal passa de "Adicionar" para "Salvar". Aparece também o botão "Cancelar".
3. Ao enviar o formulário em modo de edição, o `handleSubmit` chama `updateItem`, que atualiza o item e volta ao modo normal.
4. O usuário clica em **Remover** para excluir um item da lista.


### Atualização imutável do estado

O estado nunca é alterado diretamente. Cada operação gera um novo array:

- **Adicionar:** `[...items, newItem]`
- **Editar:** `items.map(...)`, que troca apenas o item com o `id` correspondente
- **Remover:** `items.filter(...)`

## Estilos

Os estilos ficam em `src/App.css` e usam seletores de elemento, então o JSX não precisa de `className`.

- As cores são definidas como variáveis CSS no `:root` (`--bg`, `--surface`, `--ink`, `--accent`, `--danger` etc.). Para mudar a paleta, edite essas variáveis.
- O tema escuro é aplicado com `@media (prefers-color-scheme: light)`, redefinindo as mesmas variáveis.
- O arquivo sobrescreve alguns estilos padrão do `index.css` do Vite (`body`, `#root` e `button`). Se algo aparecer fora do esperado, limpe o conteúdo do `index.css` ou remova o `import './index.css'` do `main.jsx`.
- Campos e botões têm contorno visível ao navegar por teclado (`:focus-visible`).
- Em telas de até 420px, o input ocupa uma linha inteira e os botões ficam abaixo dele.

<!-- ## Limitações conhecidas

- Os dados **não são salvos**: ao recarregar a página, a lista é perdida.
- Não há verificação de nomes duplicados.
- Não há confirmação antes de remover um item.
- O `id` baseado em `Date.now()` é suficiente para este projeto, mas não garante unicidade em cenários mais complexos.
- Os seletores do CSS dependem da estrutura atual do JSX. Mudanças no HTML podem exigir ajustes nos estilos.

## Próximos passos

- Persistir os itens no `localStorage` com `useEffect`.
- Impedir nomes duplicados e exibir mensagens de erro.
- Pedir confirmação antes de remover.
- Adicionar busca ou filtro na lista.
- Trocar os seletores de elemento por classes CSS conforme o projeto crescer.
- Separar a interface em componentes (`ItemForm`, `ItemList`, `ItemRow`).
- Integrar com uma API para salvar os dados em um servidor. -->

*Projeto desenvolvido para fins educacionais.*