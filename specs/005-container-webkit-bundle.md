# 005 — Container webkit-bundle

**A imagem `tmsoftbrasil/admin4-webkit-bundle` sai sempre de uma release. A página e o `sdk.zip` têm só o
que é público; o `admin4-webkit.zst` é completo, para os projetos Admin4.**

Fontes em `docker/webkit-bundle/`; o uso está no [README](../docker/webkit-bundle/README.md) da pasta.

## Publicação

1. `./release.sh`, na raiz.
2. Em `docker/webkit-bundle/`: `./build.sh`, `./test.sh` e `./hub.sh`.

A tag da imagem é a da release, sem o `v`, e `latest` aponta para a mais nova. O `hub.sh` recusa commit
sem release e árvore com alterações. O GitHub Actions não publica a imagem: ela é enviada à mão.

## Regras

- **O contexto do build é uma lista do que entra** (`Dockerfile.dockerignore`), nunca do que sai. O
  `.env`, o `.git` e o `tmp/` ficam de fora por construção.
- Os assets retidos ([003](003-assets-de-terceiros.md)) entram **somente** no `admin4-webkit.zst`. O
  Dockerfile compila o pacote com todos eles e os apaga antes de montar a página e o `sdk.zip`. Aborta se
  sobrar algum na parte pública ou se faltar algum no pacote.
- A lista está na variável `HELD` do Dockerfile. Ao reter um asset novo, atualize-a junto com o
  `.gitignore`.
- A imagem é compilada na máquina do autor, a única com esses arquivos. Num clone do GitHub o build
  aborta, a menos que se use `PRIVATE_ASSETS=no`, que gera o pacote sem eles.
- A imagem final tem só nginx, php-fpm e `php-mbstring`. Ferramentas de compilação ficam no estágio
  `compiler`. Exemplo que precise de outra extensão do PHP deve ser reescrito antes de aumentar a imagem.
- O SDK é compilado pelo mesmo `make.sh` das releases.
- **O `admin4-webkit.zst` e o `.sha256` fazem parte da imagem**, em `/wwwroot/sdk/htdocs/` e na URL
  `/admin4-webkit.zst`. Não mude nenhum dos dois: o caminho é copiado pelos Dockerfiles dos projetos Admin4,
  e a URL é a do `share/webkit/install.sh`. O Dockerfile confere o conteúdo; se o `install.sh` passar a
  exigir outro arquivo, acrescente-o lá.
- Arquivo ausente responde 404, nunca a página inicial: quem baixa um pacote precisa receber o erro.

## Arquivos `.min`

O esbuild do Alpine gera os `.min.js` e `.min.css`, só no build da imagem; o projeto continua sem
dependências. Ele roda sem `--format` nem `--bundle`: com qualquer um dos dois, os nomes globais, que são
a API do SDK, seriam renomeados. O aviso de autoria vai no começo de cada arquivo.

Se `web/js/sdk.min.js` e `web/css/sdk.min.css` existem, `sdk_load()` usa os dois no lugar dos fontes; se
`download/sdk.zip` existe, a página inicial mostra a seção "Baixar". No desenvolvimento nada disso
existe, e a página carrega os fontes.
