# Container admin4-webkit-bundle

Página web do admin4-webkit num container só: Alpine, nginx e php-fpm, sem banco e sem volumes.

- demonstração com todos os exemplos, usando o SDK compilado e minificado
- `/download/sdk.zip`: pacote completo (pasta `web/`), com o `.sha256` ao lado
- `/web/js/` e `/web/css/`: arquivos avulsos, normais e `.min`, do SDK inteiro e de cada componente
- `/admin4-webkit.zst`: pacote dos projetos Admin4, com o `.sha256` ao lado

Imagem: [tmsoftbrasil/admin4-webkit-bundle](https://hub.docker.com/r/tmsoftbrasil/admin4-webkit-bundle),
para `amd64` e `arm64`.

```bash
docker run -d --name admin4-webkit-bundle -p 8090:80 tmsoftbrasil/admin4-webkit-bundle
```

Abra <http://localhost:8090>.

## Pacote para os projetos Admin4

O `admin4-webkit.zst` traz o SDK em `admin/share/webkit/`, pronto para extrair em `/`. Há duas formas de
usar:

- **Por HTTP:** o `share/webkit/install.sh` dos módulos baixa `https://sdk.tmsoft.com.br/admin4-webkit.zst`,
  endereço atendido por este container, e confere o `.sha256`.
- **Num Dockerfile**, direto da imagem, no mesmo caminho da antiga `tmsoftbrasil/admin4-webkit`:

```dockerfile
FROM tmsoftbrasil/admin4-webkit-bundle:latest AS webkit
RUN cp /wwwroot/sdk/htdocs/admin4-webkit.zst /opt/admin4-webkit.zst

FROM debian:13.4
COPY --from=webkit /opt/admin4-webkit.zst /opt/admin4-webkit.zst
RUN tar -xf /opt/admin4-webkit.zst -C /
```

O `tar` precisa do `zstd` instalado.

Este pacote é para uso nos projetos Admin4 e vem completo: inclui os sons, emojis e ícones que não fazem
parte do projeto público e **não estão sob a licença MIT** ([specs/003](../../specs/003-assets-de-terceiros.md)).
A página, o `sdk.zip` e os pacotes das releases do GitHub não os têm.

## Scripts

| Script | O que faz |
|---|---|
| `build.sh` | cria a imagem local; `PLATFORMS=linux/amd64` limita a arquitetura; `PRIVATE_ASSETS=no` compila num clone do GitHub |
| `test.sh` | sobe a imagem local na porta 8090 e confere todas as páginas, exemplos e downloads |
| `hub.sh` | publica no Docker Hub a imagem da release atual |
| `run.sh` | roda em produção, atrás do Traefik, na rede `network_public` |
| `destroy.sh` | remove os containers e as imagens locais |

Para publicar uma versão: `./release.sh` na raiz do projeto e, nesta pasta, `./build.sh`, `./test.sh` e
`./hub.sh`. As regras estão em [specs/005](../../specs/005-container-webkit-bundle.md).

## Variáveis

| Variável | Padrão | Descrição |
|---|---|---|
| `TZ` | `America/Sao_Paulo` | fuso horário do PHP; o log de acesso sai em UTC |
| `TRUSTED_PROXIES` | vazia | proxies que podem informar o IP do cliente, separados por vírgula (IP ou CIDR) |

Com `TRUSTED_PROXIES` vazia, qualquer faixa privada é aceita como proxy. Se clientes chegam por VPN,
CGNAT ou rede local, informe o IP exato do Traefik. Preenchida, só ela vale; um valor inválido impede o
container de subir. O log traz `client_ip`, `client_ip_source` e `peer_ip` em cada linha.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `Dockerfile` | estágio `compiler` (make.sh, minificação e zip) e imagem final |
| `Dockerfile.dockerignore` | lista do que entra no build |
| `rootfs/etc/webkit/` | configuração do nginx e do php-fpm |
| `rootfs/opt/docker-boot.sh` | entrypoint: inicia os dois serviços e encerra o container se um deles cair |

O container roda com `--read-only`, desde que `/run` e `/tmp` sejam `tmpfs`, como no `run.sh`.
