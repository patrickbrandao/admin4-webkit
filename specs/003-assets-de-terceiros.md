# 003 — Assets de terceiros e fontes

**Só vai para o repositório o que pode ser redistribuído. O que não tem permissão clara fica apenas
no disco, listado no `.gitignore`.**

## Itens retidos

| Caminho em `wwwroot/webkit/web/assets/` | Arquivos | Motivo |
|---|---|---|
| `sounds/` | 84 | direitos de terceiros ou origem desconhecida |
| `emoji/` | 415 | desenhos sem autoria, semelhantes aos de sistemas proprietários |
| `neticons/cisco-*`, `neticons/flat-cisco-*`, `smallicons/flat-cisco-*` | 600 | a Cisco permite o uso, mas não a alteração, e há versões alteradas |
| `neticons/x3d-*` | 65 | equipamentos de rede com desenhos e nomes de produtos de fabricantes |
| `smallicons/bank-NNN.png` | 34 | logotipos de bancos |

Consequências:

- Num clone do GitHub esses arquivos não existem. Nenhum widget e nenhum exemplo pode depender deles.
- As classes correspondentes continuam em `legacy/css/60-smallicons.css`, porque outros módulos do
  Admin4 usam os ícones Cisco; sem o arquivo, a classe apenas não mostra imagem.
- Na máquina do autor eles permanecem no lugar, e o `sync.sh` os envia ao servidor de compilação. O
  pacote gerado ali **os contém** e não deve ser oferecido ao público. Os pacotes públicos são os da
  release, compilados de um clone limpo; neles faltam os ícones Cisco que outros módulos usam.
- `git clean -x` apaga esses arquivos. Há uma cópia em `tmp/assets-locais-20261227.tgz`, também fora
  do git, e na branch local `historico-privado`.

O `release.sh` recusa a publicação se algum arquivo ignorado estiver versionado.

## Exceção: o `admin4-webkit.zst` da imagem webkit-bundle

Por decisão do autor (2026-12-27), esse pacote leva **todos** os assets retidos, porque os módulos do
Admin4 ainda os usam. A exceção vale só para ele: repositório, releases do GitHub, página de
demonstração e `sdk.zip` continuam sem os arquivos. O autor decidirá como substituí-los nos módulos.
Detalhes em [005](005-container-webkit-bundle.md).

## Origem não identificada

Os conjuntos antigos de ícones sem autoria conhecida estão no repositório e são declarados no
`CREDITS.md`. Se o autor aparecer, credite ou remova. Em código novo prefira os ícones Lucide (`lu:`).

## Fontes

- Ficam em `assets/fonts/<fonte>/`, com a licença ao lado, e são declaradas em
  `core/css/05-fonts.css` com caminho absoluto `/web/assets/fonts/...`.
- Use `font-display: swap`. O navegador só baixa a fonte que algum texto usa, então declarar não pesa.
- Prefira WOFF2. Não converta a Ubuntu Mono: a licença dela trata a troca de formato como versão
  modificada, com regras de nome. A Inter é distribuída em WOFF2 pelo próprio projeto.
- Fontes proprietárias (Arial, Verdana, Tahoma, Helvetica, Segoe UI, Menlo, Consolas, SF Mono...)
  podem ser citadas em `font-family`, mas o arquivo delas nunca entra no projeto.
