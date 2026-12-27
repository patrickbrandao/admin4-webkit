# 001 — Publicação e release

**Toda alteração gera publicação imediata na `main`, com lançamento de release.**

Repositório público: <https://github.com/patrickbrandao/admin4-webkit>

## Fluxo

1. Faça a alteração e verifique (página de exemplo e console do navegador).
2. Faça o commit na `main`: um por alteração lógica, mensagem em português com o que mudou e por quê.
3. Rode `./release.sh`, ou `./release.sh "Título"` para dar um título próprio.

Quando um pedido gera vários commits, publique uma vez só, no fim: uma release com todos eles.
Não há branch de trabalho nem pull request obrigatório.

## O que o `release.sh` faz

1. Recusa se a branch não for a `main`, se houver algo sem commit ou se um arquivo retido por licença
   estiver versionado (ver [003](003-assets-de-terceiros.md)).
2. Envia **somente** a `main` e a tag nova.
3. Cria a release com as mensagens dos commits desde a anterior.

Se não houver commit novo desde a última release, ele não faz nada.

## Versão

A tag é `vAAAAMMDD.HHMM`, em UTC: o mesmo formato que o `make.sh` grava em `stdlib.getversion()`. Os
horários do build e da release são próximos, mas não idênticos.

A release leva o código-fonte que o GitHub empacota. Os pacotes compilados (`sdk.*`,
`admin4-webkit.*`) continuam saindo do `make.sh` no servidor de compilação.

## Cuidados

- **Nunca use `git push --all` nem `--mirror`.** A branch local `historico-privado` guarda o histórico
  anterior à publicação, com arquivos que não podem ser distribuídos.
- Antes do commit, confira se não entraram senhas, tokens, dados de cliente, endereços internos ou
  e-mails de terceiros. Uma publicação não se desfaz: o que saiu pode já ter sido copiado.
- Os destinos do `sync.sh` ficam no `.env`, que não é versionado (modelo em `dev/env.example`).
- Uma release com erro é corrigida por outra release. Não reescreva a `main` nem mova tags.
- Peça confirmação só para operações destrutivas: apagar release, tag ou histórico.
