# ORBITEX Command

Simulador visual de acompanhamento orbital com painel de comando e navegação lateral.

## Como explorar

Entre por / e abra `/command`. Alterne os módulos da barra lateral e observe as mudanças no painel e no cabeçalho.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/pages/Command.tsx`](src/pages/Command.tsx)
- [Dependências e comandos](package.json)

A visualização é demonstrativa. O cenário Spline depende de conexão externa. Verifique o carregamento também em telas menores.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
