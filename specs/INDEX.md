# Especificações do admin4-webkit

Índice das decisões que valem para todo o projeto. Este arquivo é carregado junto com o `AGENTS.md`;
as especificações completas ficam em arquivos separados, abertos quando o assunto aparecer.

## Regra permanente: toda alteração é publicada

**Toda alteração gera publicação imediata na `main` do GitHub, com lançamento de release.** Depois
de verificar a alteração e fazer o commit, rode `./release.sh`, sem pedir confirmação. O trabalho só
termina com a release no ar. Detalhes e exceções em [001](001-publicacao-e-release.md).

## Especificações

| Nº | Especificação | Leia quando for |
|---|---|---|
| [001](001-publicacao-e-release.md) | Publicação e release | concluir qualquer alteração, criar versão, mexer no `release.sh` |
| [002](002-licenca-e-creditos.md) | Licença e créditos | acrescentar código, desenho ou fonte de terceiros |
| [003](003-assets-de-terceiros.md) | Assets de terceiros e fontes | incluir ou remover ícones, imagens, sons e fontes |
| [004](004-pagina-inicial-e-readme.md) | Página inicial e README | mudar a apresentação do projeto ou a lista de componentes |
| [005](005-container-webkit-bundle.md) | Container webkit-bundle | mexer em `docker/` ou publicar a imagem no Docker Hub |

## Como acrescentar uma especificação

1. Crie `specs/NNN-<slug>.md` com o próximo número livre. Números não são reaproveitados.
2. Comece pela regra, em uma frase; depois os motivos e os detalhes.
3. Acrescente a linha na tabela acima. Especificação fora deste índice não vale.
4. Se uma decisão mudar, altere a especificação existente em vez de criar outra que a contradiga.
