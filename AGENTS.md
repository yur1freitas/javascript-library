# Guia para agentes

## Visão geral

Este repositório é um template enxuto para uma biblioteca JavaScript/TypeScript. Preserve a organização existente e prefira mudanças pequenas, consistentes com os padrões e a configuração do projeto

## Estrutura

- `src/`: código-fonte público da biblioteca
- `__test__/`: testes; mantenha-os organizados de acordo com os módulos em `src/`
- `__mocks__/`: mocks compartilhados usados pelos testes
- `dist/`: artefatos gerados pelo build; não edite manualmente
- `.github/workflows/`: automações de CI, dependências e publicação
- `.devcontainer/`: configuração e preparação do ambiente de desenvolvimento
- `.vite-hooks/`: hooks do Git; o pre-commit executa a verificação de arquivos staged
- `.vscode/`, `.zed/`: configurações de editor para lint e formatação

## Comandos

Os scripts ficam em `package.json` e usam Vite Plus (`vp`):

- `aube --help`: mostrar todos os comandos e argumentos do package manager `aube`
- `aube ci`: instala as dependências de forma reproduzível
- `aube run vpx <arquivo>` (`vpx <arquivo>`): executa o código do arquivo Javascript
- `aube run vpx:watch <arquivo>` (`vpx --watch <arquivo>`): executa o código do arquivo Javascript e observa alterações
- `aube run build` (`vp pack`): gera o pacote da biblioteca em `dist/`
- `aube run check` (`vp check`): executa as verificações de tipos, lint e formatação
- `aube run check:fix` (`vp check --fix`): verifica / corrige problemas de tipos, lint e formatação
- `aube run lint` / (`vp lint`): verifica problemas de lint
- `aube run lint:fix` / (`vp lint --fix`): verifica / corrige problemas de lint
- `aube run fmt` (`vp fmt`): formata os arquivos
- `aube run test` (`vp test`): executa os testes
- `aube run test:coverage` (`vp test --coverage`): executa os testes com verificação de cobertura de código.
- `aube run staged` (`vp staged`): verifica arquivos staged; `vp staged --verbose` é usado pelo hook de pre-commit.
- `aube run cliff` (`git-cliff`): gera notas de versão a partir do histórico Git
- `aube check`: verifica se as dependências instaladas podem ser resolvidas

Vite Plus reúne as ferramentas de lint, formatação, testes, git hooks e build web (`vp build`) e de biblioteca (`vp pack`). A configuração compartilhada — incluindo testes, alias, regras de lint e build — está em `vite.config.ts`. Neste template, o script `build` está configurado para empacotar a biblioteca

## Padrões de implementação

- TypeScript é estrito; evite `any` e mantenha tipos explícitos quando necessário
- Use `~/` para importar módulos de `src/`
- Testes usam Vitest via `vite-plus/test` e ficam em `__test__/**/*.test.ts`
- Siga a formatação definida em `vite.config.ts`: quatro espaços, aspas simples e sem ponto e vírgula
- Não altere arquivos gerados em `dist/` nem lockfiles manualmente; use os comandos de build e gerenciamento de dependências

## GitHub Actions

Os workflows em `.github/workflows/` automatizam:

- `autofix.yml`: formata e aplica correções de lint em pull requests
- `check.yml`: verifica tipos e dependências em pull requests
- `test.yml`: executa os testes em pull requests
- `dependency-scanner.yml`: revisa dependências introduzidas em pull requests
- `bump.yml`: sob acionamento manual, atualiza a versão, cria tag e envia para `main`
- `release.yml`: em tags estáveis `vMAJOR.MINOR.PATCH`, compila, publica o pacote no GitHub Packages e cria uma release com notas geradas por `git-cliff`
