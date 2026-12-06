[MISE_SITE]: https://mise.jdx.dev/

# JavaScript Library Template

Um template moderno para desenvolvimento de bibliotecas JavaScript de forma simples, eficiente, automatizada e segura

- [TypeScript](https://www.typescriptlang.org/) v7

- [Node.js](https://nodejs.org/) v26

- [Vite+](https://viteplus.dev/) para fornecer ferramentas de linting, building, testing e git hooks, tudo em um

- [mise][MISE_SITE] para gerenciamento de ferramentas de desenvolvimento

- [aube](https://aube.sh/) como gerenciador de pacotes npm

- Github Actions para verificação de tipos e dependências, linting e formatação, testes, bump de versão, building e release

- [Renovate](https://docs.renovatebot.com/) para atualizações automáticas de dependências npm, github actions, runtimes e package managers

- [Devcontainer](https://containers.dev/) para ambiente de desenvolvimento pré-configurado e replicável

## 🚀 Uso

### Clonar Repositório

Tenha o [git](https://git-scm.com/) instalado antes de executar o comando abaixo:

```bash
git clone https://github.com/yur1freitas/javascript-library.git
```

### Com Devcontainer

Tendo o Docker instalado na sua máquina, abra a pasta do projeto com uma IDE que suporte devcontainers, como [VSCode](https://code.visualstudio.com/) ou [Zed](https://zed.dev/)

- No **VScode**, tenha a extensão Dev Containers (`ms-vscode-remote.remote-containers`) instalada, pressione `Ctrl+Shift+P` e busque pela opção "Dev Containers: Open Folder in Container...", ao selecionar o projeto, o container será construído e a IDE irá abrir o ambiente de desenvolvimento automaticamente

- No **Zed**, pressione `Ctrl+Shift+P` e busque pela opção "projects: open dev container", ao clicá-la, o container será construído e a IDE irá abrir o ambiente de desenvolvimento automaticamente

No ambiente de desenvolvimento, execute o seguinte comando para instalar as dependências npm:

```bash
aube install
```

### Sem Devcontainer

**Acessar diretório**

```bash
cd javascript-library
```

**Instalar runtime e package manager**

Antes de executar o comando, tenha o [mise][MISE_SITE] instalado:

```bash
mise install
```

**Instalar dependências**

```bash
aube install
```

ou

```bash
mise exec -- aube install
```

## ⚙️ Configuração

### `package.json`

No `package.json` altere as informações do pacote:

```json
{
    "name": "PACKAGE_NAME",
    "version": "0.0.0",
    "description": "PACKAGE_DESCRIPTION",
    "keywords": [],
    "license": "MIT",
    "author": "YOUR_NAME <YOUR_EMAIL>",
    "repository": {
        "type": "git",
        "url": "https://github.com/<GITHUB_USERNAME>/<GITHUB_REPOSITORY_NAME>"
    }
    // ...
}
```

### Readme

Esse `README.md` também deverá ser editado para conter as informações da sua biblioteca

### Licença

Por padrão a licença é MIT e está associada ao nome de usuário e o link do github do autor desse template. Edite o arquivo `LICENSE` conforme achar necessário. No mínimo a modifique para corresponder ao seu usuário do Github e ao ano que você está

```text
MIT License

Copyright (c) CURRENT_YEAR-PRESENT GITHUB_USERNAME <GITHUB_LINK>

...
```

### Deploy

Na action `release.yml` apenas o deploy no registro do GitHub é habilitado por padrão, mas há suporte ao registro do [npm](https://www.npmjs.com/) que está desabilitado

Para habilitá-lo, você deverá primeiro acessar a sua conta do NPM para fazer as configurações necessárias. Ele tem uma documentação completa sobre, [clique aqui](https://docs.npmjs.com/trusted-publishers) para acessar

Após isso, você deve descomentar as linhas em `release.yml`:

```yml
# id-token: write
```

```yml
# NPM_REGISTRY: https://registry.npmjs.org
```

```yml
# - name: Publish to NPM Registry
#   run: |
#       mise exec -- aube publish --provenance --access public --registry $NPM_REGISTRY .pack/*
```

Em seguida atualizar o seu repositório para receber as modificações da configuração

### Renovate

Para o Renovate funcionar, você deverá instalar o [app](https://github.com/marketplace/renovate/) no repositório

### Autofix

Para que a action `autofix.yml` funcione corretamente, você deverá instalar o [app](https://github.com/marketplace/autofix-ci/) no repositório

## 🏗️ Estrutura

| Diretório            | Descrição          |
| -------------------- | ------------------ |
| `src/`               | Código-fonte       |
| `__test__/`          | Testes             |
| `__mocks__/`         | Mocks para testes  |
| `dist/`              | Resultado do build |
| `.github/workflows/` | GitHub Actions     |

## ⌨️ Comandos

| Comando                        | Equivalente             | Descrição                                                                       |
| ------------------------------ | ----------------------- | ------------------------------------------------------------------------------- |
| `aube run vpx <arquivo>`       | `vpx <arquivo>`         | Executa o código do arquivo JavaScript                                          |
| `aube run vpx:watch <arquivo>` | `vpx --watch <arquivo>` | Executa o código do arquivo JavaScript e observa alterações                     |
| `aube run build`               | `vp pack`               | Gera o pacote da biblioteca em `dist/`                                          |
| `aube run check`               | `vp check`              | Executa as verificações de tipos, lint e formatação                             |
| `aube run check:fix`           | `vp check --fix`        | Verifica / corrige problemas de tipos, lint e formatação                        |
| `aube run lint`                | `vp lint`               | Verifica problemas de lint                                                      |
| `aube run lint:fix`            | `vp lint --fix`         | Verifica / corrige problemas de lint                                            |
| `aube run fmt`                 | `vp fmt`                | Formata os arquivos                                                             |
| `aube run test`                | `vp test`               | Executa os testes                                                               |
| `aube run test:coverage`       | `vp test --coverage`    | Executa os testes com verificação de cobertura de código                        |
| `aube run staged`              | `vp staged`             | Verifica arquivos staged; `vp staged --verbose` é usado pelo hook de pre-commit |
| `aube run cliff`               | `git-cliff`             | Gera notas de versão a partir do histórico Git                                  |
| `aube check`                   | —                       | Verifica se as dependências instaladas podem ser resolvidas                     |

## 🔄 Github Actions

| Workflow                 | Gatilhos                                     | Responsabilidades                                                                                                                    |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `autofix.yml`            | Pull requests                                | Executa `aube run fmt` e `aube run lint:fix`; envia as correções encontradas de volta por meio da ação de autofix                    |
| `check.yml`              | Pull requests                                | Confirma a resolução das dependências com `aube check -r` e executa as verificações de tipos com `aube run check --no-fmt --no-lint` |
| `test.yml`               | Pull requests                                | Instala as dependências e executa a suíte de testes com `aube run test`                                                              |
| `dependency-scanner.yml` | Pull requests                                | Analisa as dependências modificadas em busca de problemas conhecidos com a `dependency-review-action`                                |
| `bump.yml`               | Execução manual                              | Solicita `major`, `minor` ou `patch`, atualiza a versão no `package.json`, cria uma tag SemVer e envia o commit e a tag para `main`  |
| `release.yml`            | Tags `vMAJOR.MINOR.PATCH` ou execução manual | Valida a tag, compila a biblioteca, publica no GitHub Packages e cria uma GitHub Release com notas geradas pelo Git Cliff            |

### Versionar e Publicar

1. Abra a aba **Actions** do repositório

2. Execute o workflow **Bump Version** e selecione o tipo de atualização

3. O workflow cria um commit como `chore: vX.Y.Z`, cria a tag `vX.Y.Z` e envia os dois atomicamente para o repositório

4. A criação da tag inicia o workflow **Build and Release**

## Licença

MIT © [yur1freitas](LICENSE)
