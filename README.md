# frontend-lab

Repositório de estudos/prática de **JavaScript moderno** e **React** (Create React App), organizado em dois módulos:

- `javascript/`: exemplos em HTML + JS (conceitos de ES6+ e Web APIs)
- `react-examples/`: app React simples com rotas (React Router)

## Estrutura

```plaintext
├── javascript/
│ ├── 01_escopo.html
│ ├── 02_*.html
│ ├── ...
│ ├── 12_shadow-dom.html
│ └── shadowDom.js
└── react-examples/
├── public/
├── src/
├── package.json
└── yarn.lock
```

## Pré-requisitos

- Node.js (recomendado LTS)
- Yarn (opcional) ou npm

## Como rodar

### JavaScript (arquivos .html)

Basta abrir os arquivos em `javascript/` no navegador.

Dica: para evitar problemas de CORS e facilitar o debug, você pode usar um server local:

- VSCode: extensão **Live Server**
- Ou qualquer servidor estático simples (ex.: `npx serve`)

### React (react-examples)

```bash
cd react-examples
yarn
yarn start
```

- Acesse: `http://localhost:3000`

### Notas

- Alguns arquivos foram ajustados para ficar compatíveis com regras do SonarLint (ex.: lang no HTML, typeof ao invés de instanceof, uso de type="module" quando necessário).
- Este repositório é voltado para estudo/treino e pode conter exemplos intencionalmente simples.

### Licença

- MIT — veja o arquivo LICENSE.
