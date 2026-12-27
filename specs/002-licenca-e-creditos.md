# 002 — Licença e créditos

**O SDK é livre sob a licença MIT: qualquer uso, desde que o aviso de autoria seja mantido.**

## Por que MIT

O objetivo é permitir uso livre com crédito ao autor. A MIT é a licença de software mais próxima
disso: libera uso, alteração, distribuição e venda, e exige que o aviso de copyright acompanhe as
cópias. A CC BY tem a mesma ideia, mas a própria Creative Commons não a recomenda para software.

A MIT exige o aviso nas cópias do código; ela não obriga a exibir o nome do autor na tela.

## Onde fica cada aviso

| Arquivo | Papel |
|---|---|
| `LICENSE` | texto da licença do SDK |
| `CREDITS.md` | autor do SDK e todo o material de terceiros |
| `wwwroot/admin/{js,css}/copyright.*` | aviso carregado antes do SDK em produção |
| `wwwroot/webkit/web/assets/licenses/` | licenças do código de terceiros |
| `wwwroot/webkit/web/assets/fonts/<fonte>/` | licença de cada fonte, junto dos arquivos |

O `make.sh` copia `LICENSE` e `CREDITS.md` para o pacote e aborta se faltarem.

## Ao usar material de terceiros

1. Só entra o que tem licença identificada e que permita redistribuição e uso comercial: MIT, ISC,
   BSD, Apache 2.0, CC0, CC BY, OFL e equivalentes. GPL, AGPL e licenças "não comercial" não entram.
2. Guarde o texto da licença em `assets/licenses/` (código) ou na pasta do material.
3. Acrescente a linha no `CREDITS.md` e um comentário com autor e licença no arquivo que usa.
4. Portar ou adaptar também conta: o crédito é devido mesmo com o código reescrito.
