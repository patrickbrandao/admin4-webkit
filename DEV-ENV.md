# Ambiente de desenvolvimento local do WebKit

Este módulo roda **sem compilação**: o nginx serve `wwwroot/webkit/` e o `index.php`
chama `sdk_load()`, que varre o disco e emite uma tag por arquivo. Editou → recarregou.

## Pré-requisitos

- Homebrew no macOS
- `nginx` e `php` (PHP-FPM) do Homebrew

```bash
brew update
brew install nginx php
```

Verifique as versões (o `php-fpm` fica no keg, não no `PATH`):

```bash
nginx -v
php -v
/opt/homebrew/opt/php/sbin/php-fpm -v
```

## Configuração

O arquivo de config do nginx em `/opt/homebrew/etc/nginx/nginx.conf` é uma **cópia** de
`dev/mac-os-homebrew-nginx.conf`. Sempre edite o arquivo do repositório e copie por cima:

```bash
cp dev/mac-os-homebrew-nginx.conf /opt/homebrew/etc/nginx/nginx.conf
nginx -t
```

Pontos que **precisam** estar certos no config (são a causa mais comum de "não sobe"):

| Item            | Valor neste ambiente                                         |
|-----------------|--------------------------------------------------------------|
| `listen`        | `8081`                                                       |
| `root`          | `/Users/patrickbrandao/Admin4/admin4-webkit/wwwroot/webkit`  |
| `/inc/*`        | `/Users/patrickbrandao/Admin4/admin4-webkit/wwwroot/webkit/web/inc/` |
| `fastcgi_pass`  | `127.0.0.1:9000`                                             |
| docroot         | `wwwroot/webkit/` (o `index.php` fica na raiz do docroot)    |

> **Porta:** a documentação antiga falava em 8080, mas nesta máquina a 8080 é do Docker
> (traefik da stack `nuva-edu`) e a 7000 é do **AirPlay Receiver** do macOS (ControlCenter).
> Por isso o config usa **8081**. Se ela também estiver ocupada, troque `listen` no arquivo
> do repo e copie de novo. Para liberar a 7000 sem trocar de porta:
> `System Settings → General → AirDrop & Handoff → desligar AirPlay Receiver`.

> **Caminhos absolutos:** `root` e os `alias` são absolutos porque o nginx não expande
> variáveis de ambiente no config. Se o repositório mudar de lugar, atualize os caminhos
> no `dev/mac-os-homebrew-nginx.conf`, rode `nginx -t` e reinicie.

## PHP-FPM

O `www.conf` padrão do Homebrew escuta em **`127.0.0.1:9000`**, não em unix socket. O
`dev/mac-os-homebrew-nginx.conf` já aponta o `fastcgi_pass` para essa porta. Confira:

```bash
grep '^listen' /opt/homebrew/etc/php/*/php-fpm.d/www.conf
# listen = 127.0.0.1:9000
```

Se preferir unix socket, troque o `listen` no `www.conf` **e** o `fastcgi_pass` no nginx —
os dois lados têm de combinar.

## Subir os serviços

```bash
brew services start php     # sobe o PHP-FPM (label sh.brew.php)
brew services restart nginx # (re)carrega o config (label sh.brew.nginx)
brew services list
```

O esperado é `nginx started` e `php started`. Se o nginx aparecer como `error`, veja
`/opt/homebrew/var/log/nginx/main-error.log`: quase sempre é porta ocupada ou config inválido.

## Verificação

```bash
# 1) PHP executando (deve retornar 200 e o título TMSoft WebSdk)
curl -s -o /dev/null -w '%{http_code}\n' 'http://localhost:8081/?page=jgauge'

# 2) endpoint JSON de exemplo (deve retornar JSON, sem Warning/Fatal)
curl -s 'http://localhost:8081/web/samples/jgauge/json-jgauge.php?console=tst'
# {"value":51,"total":100}

# 3) estáticos do SDK e libs transportadas (inc/)
curl -s -o /dev/null -w '%{http_code}\n' 'http://localhost:8081/web/core/css/10-reset.css'
curl -s -o /dev/null -w '%{http_code}\n' 'http://localhost:8081/web/inc/dygraphs/dygraph-2.1.0-site.js'
curl -s -o /dev/null -w '%{http_code}\n' 'http://localhost:8081/inc/jquery/jquery.js'

# 4) índices dos componentes e cada exemplo (samples/<w>/NN-<slug>.php)
cd wwwroot/webkit/web/samples
for f in */[0-9][0-9]-*.php; do
  w=${f%%/*}; ex=$(basename "$f" .php)
  printf '%-40s ' "$f"
  curl -s -o /dev/null -w '%{http_code}\n' "http://localhost:8081/?page=$w&ex=$ex"
done
```

Depois abra `http://localhost:8081/?page=<widget>&ex=<NN-slug>` no navegador e confira o console.

## Diagnóstico rápido

| Sintoma                                        | Causa / solução                                                                 |
|------------------------------------------------|---------------------------------------------------------------------------------|
| `nginx: [emerg] bind() to ... failed (48)`      | Porta ocupada. `lsof -nP -iTCP:8081 -sTCP:LISTEN` e escolha outra porta.         |
| `nginx: [emerg] no "events" section`            | Config errado/incompleto. Recopie `dev/mac-os-homebrew-nginx.conf` e rode `nginx -t`. |
| Página PHP **baixa** como texto / 502           | PHP-FPM parado ou `fastcgi_pass` não aponta para `127.0.0.1:9000`.               |
| `File not found` / `Primary script unknown`     | `root`/`SCRIPT_FILENAME` errado, ou o repo saiu de `/Users/.../Admin4/`.          |
| 404 em exemplos                                | Os exemplos chamam `/web/samples/<w>/...`; o docroot tem de ser `wwwroot/webkit`.|
| `Warning: require(...): Failed to open stream`  | Endpoint com caminho errado: de `web/samples/<w>/` até `core/` use `__DIR__."/../../../../../core/..."`. |
| Serviço cai logo após iniciar                   | Veja `main-error.log` e `~/Library/LaunchAgents/` (agentes duplicados de nginx). |

> **Agentes duplicados:** se existir `~/Library/LaunchAgents/com.nginx.plist` apontando para
> `/opt/homebrew/etc/nginx/proxy.conf` (arquivo vazio), ele gera `no "events" section` a cada
> login. Não é o serviço do Homebrew — remova-o (`launchctl bootout gui/$(id -u) <label>` e
> apague o plist) para não conflitar com `sh.brew.nginx`.

## Logs

```bash
tail -f /opt/homebrew/var/log/nginx/main-error.log
tail -f /opt/homebrew/var/log/nginx/access-default.log
tail -f /opt/homebrew/var/log/php-fpm.log
```

## Estrutura servida

```
wwwroot/webkit/          -> docroot (http://localhost:8081/)
├── index.php            -> demo dos componentes (menu, guias Exemplo/Código, janela de debug + iframe)
├── old-index.php        -> versão anterior da demo
└── web/                 -> /web/  (componentes do SDK, servidos direto)
    ├── core/            -> js/ e css/ base
    ├── widgets/<w>/     -> js/, css/, ui/
    ├── assets/          -> imagens/ícones globais
    ├── inc/             -> bibliotecas externas transportadas (d3js, dygraphs, jquery, jqueryui, socket.io)
    └── samples/         -> <w>/_widget.php, <w>/NN-<slug>.php (1 exemplo cada), <w>/json-*.php
```

`/inc/` é `alias` de compatibilidade para `wwwroot/webkit/web/inc/` (também acessível em `/web/inc/`).
O SDK não depende dessas bibliotecas; elas são apenas transportadas para outros módulos Admin4.
