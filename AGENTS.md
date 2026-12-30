# admin4-webkit — Instruções para Agentes de IA

Este é o módulo **webkit** do sistema Admin4. As regras universais do Admin4 estão em
`../admin4-core/AGENTS.md` — leia-as antes; este documento cobre apenas o que é específico
deste módulo.

As especificações do projeto são indexadas em `specs/INDEX.md`, incluído aqui:

@specs/INDEX.md

## O que é este projeto

Framework de UI para navegador (**JavaScript + CSS puros, sem dependências externas**:
sem jQuery, sem npm, sem bundler, sem transpilação). Fornece a biblioteca base (`stdlib`),
o barramento de componentes (`cm_*`) e ~26 widgets visuais (janelas, tabelas, árvores,
gráficos, gauges, menus, formulários) usados por todos os demais módulos Admin4.

O produto final é o pacote `admin4-webkit.zst`, que instala os arquivos em
`/admin/share/webkit/`, `/admin/core/webkit/` e `/admin/wwwroot/webkit/` do container/host de produção.

## Mapeamento no padrão Admin4

| Pasta do repo   | Destino em produção        | Conteúdo                                                        |
|-----------------|----------------------------|-----------------------------------------------------------------|
| `core/webkit/`  | `/admin/core/webkit/`      | Bibliotecas PHP: loader de dev (`sdk.php`) e ferramentas de build |
| `share/webkit/` | `/admin/share/webkit/`     | Scripts de infra: `install.sh`, `docker-*.sh`, `vital-*.dat`, `webinc.dat` |
| `wwwroot/`      | `/admin/wwwroot/`          | Conteúdo publicado via HTTP                                      |
| `dev/`          | (não vai para produção)    | Configuração do ambiente local de desenvolvimento                |
| `docker/`       | (não vai para produção)    | Imagem pública `webkit-bundle`: demo, SDK minificado e downloads (`specs/005-container-webkit-bundle.md`) |
| `specs/`        | (não vai para produção)    | Especificações, a partir de `specs/INDEX.md`                      |

Atenção ao "duplo destino": o **código-fonte** do SDK mora em `wwwroot/webkit/web/`, mas o
**resultado compilado** é instalado em `/admin/share/webkit/{js,css,assets,inc,ui}/` —
é lá que os outros módulos consomem via `webinc.dat` (e sob `/web/inc/` ou `/inc/` para
bibliotecas externas transportadas).

## Estrutura de `wwwroot/webkit/` (docroot do servidor HTTP)

```
wwwroot/webkit/
├── index.php              # Página de demonstração: moldura (menu, cabeçalho, guias, janela de debug) + exemplo em iframe (`embed=1`)
├── old-index.php          # Versão anterior da demo (menu em janela flutuante), mantida para consulta
└── web/                   # Componentes do SDK, servidos em /web/ no navegador
    ├── core/
    │   ├── js/NN-nome.js      # Biblioteca base (22 arquivos)
    │   └── css/NN-nome.css    # CSS base: reset, estilo, efeitos, ícones
    ├── widgets/<widget>/
    │   ├── js/NN-<widget>_*.js
    │   ├── css/NN-<widget>_*.css
    │   └── ui/                # Imagens usadas SOMENTE pelo CSS deste widget
    ├── assets/                # Imagens e ícones globais (ui, gif, smallicons, bigicons, lucide...), fonts/ e licenses/
    ├── inc/                   # Bibliotecas externas apenas transportadas para outros módulos (d3js, dygraphs, jquery, jqueryui, socket.io) — fora do sdk.js/sdk.css
    ├── legacy/css/            # CSS legado de ícones por classe (sm-/bi-) → css/sdk-icons-legacy.css, fora do sdk.css
    └── samples/               # Demo (só desenvolvimento; o make.sh descarta)
        ├── _lib.php           # Catálogo: varre as pastas e monta menu/índices
        ├── _shared/           # shell.{css,js} (moldura), page.{css,js} (dentro do iframe), Prism e dados comuns
        ├── _template/         # Modelo para um componente/exemplo novo
        └── <widget>/          # Uma pasta por componente (= uma pasta no menu)
            ├── _widget.php    # Metadados: label, icon, group, order, description
            ├── NN-<slug>.php  # Um exemplo por arquivo, ordenado pelo prefixo NN
            └── json-*.php     # Endpoints/dados falsos que alimentam os exemplos
```

### Regra nº 1: a ordem dos arquivos é dada pelo nome

Tudo é concatenado em ordem lexicográfica (`ls -1 *.js | sort`). O prefixo numérico
`NN-` **é** o mecanismo de ordenação e resolução de dependência. Consequências:

- Um arquivo que define globais deve ter número menor que quem os usa
  (`01-<w>_global.js` antes de `02-<w>_init.js`, `_callback.js` sempre por último).
- Renumerar um arquivo pode quebrar a carga. Ao criar arquivo novo, escolha um número
  que respeite a dependência, não o próximo número livre.
- Não existe `import`/`export`/módulos ES. Tudo é global.

### Anatomia de um widget

Os widgets seguem um padrão consistente — copie de um existente (`jgauge` é o menor
completo; `wide` e `jstab` são os maiores):

| Arquivo                 | Papel                                                                 |
|-------------------------|-----------------------------------------------------------------------|
| `01-<w>_global.js`      | Declara o registry global: `<w>_list = {};`                            |
| `02-<w>_init.js`        | Função pública `<w>(_sid, _config)` — cria o componente, retorna `_nid` |
| `03-<w>_html.js`        | Geração do HTML do componente                                          |
| `04-<w>_obj.js`         | Normalização/validação das propriedades do objeto                      |
| `05-<w>_event.js`       | Manipuladores de eventos DOM                                           |
| `06-<w>_sanity.js`      | Saneamento de valores                                                  |
| `07-<w>_remote.js`      | Integração com o motor XHR (`cm_engine_*`)                              |
| `NN-<w>_callback.js`    | **Último** — registra o widget no barramento `cm_*`                     |

Contrato mínimo do `_callback.js`:

```js
cm_register_object_callback('<w>',  <w>_component_get);
cm_register_reply_callback('<w>',   <w>_reply);
cm_register_clean_callback('<w>',   <w>_clean);
cm_register_cleanup_callback('<w>', <w>_cleanup);
```

Convenções de identificadores dentro dos widgets:

- `_sid` = id string vindo do usuário (id de elemento DOM); `_nid` = id numérico interno
  (`stdlib.str2number(_sid)`), chave em `<w>_list`.
- Funções globais: `snake_case` **sempre prefixadas pelo nome do widget** (`jgauge_set`,
  `jtable_reload`). O namespace é global — prefixo sem exceção.
- Variáveis locais e parâmetros começam com `_` (`_nid`, `_config`, `_properties`).
- Indentação com **TAB**. Comentários em português.

### Núcleo (`core/js/`)

- `81-stdlib.js` — objeto global `stdlib` (alias `N`): tipos, strings, números, datas,
  DOM. É a base de tudo; prefira `stdlib.*` a reimplementar utilitários.
- `23-components.js` — barramento `cm_*`: registro de componentes, motor XHR compartilhado
  (`cm_engine_play/stop/pause/send`), disparo de eventos. O cabeçalho do arquivo documenta
  toda a API — leia-o antes de mexer em qualquer integração remota.
- `51-jlang.js` — i18n (`lang.ptbr`, `lang.ptpt`, `lang.enus`). Strings visíveis ao usuário
  vão no catálogo, não hard-coded no widget.
- Demais: `10-cron`, `21-anim`, `22-color`, `31-cryptlib`, `32-datetime`, `33-geov`,
  `34-http-layer`, `41-ipv4`, `42-ipv6`, `52-jsf`, `53-store`, `60-jrpc`, `61-uajax`,
  `71-scenario`, `82/83-stdlib_*`, `91-vlib`, `92-canvas`, `93-svg`.

### Ícones — resolvedor por nome (`84-icons.js`)

Widgets **não** montam mais classe com `'sm-'+icone`. Use
`stdlib.icon_class(nome, prefixo_padrao)`, que devolve `ic-<fam> ic-<fam>-<nome>` e cria a
regra CSS sob demanda numa `<style>` própria (sem CSS gigante, sem base64).

- Nome: `lu:save` (Lucide, `assets/lucide/*.svg`), `sm:add` (`smallicons`), `bi:add`
  (`bigicons`), `mi:`, `hi:`, `net:`, `os:` (`assets/os`: `macos`, `windows`, `linux`); sem prefixo usa a família padrão do componente.
  Formas legadas `sm-add`/`bi-add`/`micon-add` são convertidas. Palavras após a primeira
  (`'alert bg-blink'`) são repassadas como classes extras.
- Cada widget tem `icon_prefix` (padrão `sm`; `udialog` = `bi`, `lu` nos estilos `minui*`; `ubuttons` por estilo em
  `ubuttons_icon_prefix`; `jstab` = `lu` nos estilos `minui*`; `wide` por estilo em `wide_global.icon_prefix`).
- Nomes que não batem com o arquivo vêm de `85-icons_alias.js`, **gerado** por
  `php core/webkit/icons-alias.php` a partir de `60-smallicons.css`, `61-ui.css` e
  `62-bigicons.css` — rode-o de novo se esses CSS mudarem; não edite o `.js` à mão.
- 4º parâmetro = ícone reserva se o arquivo der 404 (o `jstab` usa `sm:tab`, porque o ícone
  padrão de uma guia é o id dela). 3º parâmetro `true` = máscara (SVG na cor do texto; só em
  elemento que contém apenas o ícone).
- Os CSS legados por classe (`web/legacy/css/60-smallicons.css`, `62-bigicons.css`) **não**
  estão no `sdk.css`: o build os publica como `css/sdk-icons-legacy.css` (webinc 10002), só
  para o HTML escrito à mão nos outros módulos (`class="sm-x"`). O loader de dev carrega
  `legacy/css/` por último, como em produção. Não acrescente ícones lá — basta o arquivo
  existir em `assets/`. As classes estruturais (`.sm-icon`, `.smbox-*`, `.smsqr-*`,
  `.sm-label-with-icon`, `.bi-icon`, `.bigicon`...) ficam em `core/css/59-icons-base.css`.

### Caminhos de imagem no CSS — regra crítica

Existem dois regimes e eles **não** são intercambiáveis:

1. **Imagens do próprio widget** → caminho relativo `url("../ui/arquivo.png")`.
   Funciona nos dois layouts: em dev `widgets/<w>/css/` → `widgets/<w>/ui/`; em produção
   `web/css/` → `web/ui/` (o build achata todos os `ui/` num só diretório).
   **Nunca** use caminho absoluto para `ui/`, e cuide para não colidir nomes entre widgets
   — o achatamento é global, `wide_dmim_close.png` já vem prefixado pelo widget por isso.
2. **Assets globais** → caminho absoluto `url(/web/assets/gif/loader.gif)`.
   O prefixo `/web/` é fixo, tanto em dev (alias do nginx) quanto em produção.

## Ambiente de desenvolvimento local

Roda **sem compilação**: `index.php` chama `sdk_load()` (em `core/webkit/sdk.php`), que
varre o disco e emite uma tag `<link>`/`<script>` por arquivo. Editou → recarregou a página.

- nginx + php-fpm do Homebrew; configuração-fonte em `dev/mac-os-homebrew-nginx.conf`,
  que deve ser copiada para `/opt/homebrew/etc/nginx/nginx.conf`.
- Docroot: `wwwroot/webkit/`, porta **8081** (8080 e 7000 costumam estar ocupados nesta
  máquina — Docker/traefik e AirPlay, respectivamente). O `index.php` fica na raiz do docroot;
  `/web/` resolve para `wwwroot/webkit/web/` (componentes do SDK e bibliotecas transportadas em
  `/web/inc/`); `/inc/` também aponta para `wwwroot/webkit/web/inc/` por compatibilidade.
- PHP-FPM do Homebrew escuta em `127.0.0.1:9000` (não em unix socket); o nginx precisa
  usar `fastcgi_pass 127.0.0.1:9000`. Suba-o com `brew services start php`.
- Detalhes em [DEV-ENV.md](DEV-ENV.md).

Reiniciar o servidor:

```bash
brew services restart nginx
```

Ver logs:

```bash
tail -f /opt/homebrew/var/log/nginx/access-default.log /opt/homebrew/var/log/nginx/main-error.log
```

### Como verificar uma alteração

Não há testes automatizados nem linter. A verificação é visual/funcional:

```bash
curl -s -o /dev/null -w '%{http_code}\n' 'http://localhost:8081/?page=jgauge'
```

Depois abra `http://localhost:8081/?page=<widget>` no navegador e confira o console.
Para um widget novo, a página de exemplo é parte do entregável (veja abaixo).

## Como adicionar ou alterar um widget

1. Crie `wwwroot/webkit/web/widgets/<w>/` com `js/`, `css/` e (se houver imagens) `ui/`,
   seguindo a numeração e o contrato de `_callback.js` descritos acima.
2. Copie `wwwroot/webkit/web/samples/_template/` para `samples/<w>/` e ajuste o
   `_widget.php` (`label`, `icon` Lucide (`lu:nome`), `group`, `order`, `description`) — é ele
   que coloca a pasta do componente no menu lateral, no grupo `group` (`windows`, `nav`, `data`,
   `form`, `base` ou `ready`, ver `samples_group_labels()`) e na posição dada por `order`.
3. Crie **um arquivo por exemplo**: `samples/<w>/NN-<slug>.php` (`NN` = ordem; `<slug>` em
   `[a-z0-9-]`). O cabeçalho PHP traz `// @title:`, `// @description:` e, opcionalmente,
   `// @stage: <px>` (altura mínima da área de demonstração, para janelas/diálogos
   posicionados não cobrirem o código), `// @layout: full` (sem a margem padrão da página, para
   exemplos que ocupam a tela toda) e `// @debug: 1|0` (veja abaixo). O código fica dentro de `function widget_boot(){...}`
   entre `//@script-start` / `//@script-end`; o HTML entre
   `<!-- //@html-start -->` / `<!-- //@html-end -->`. Cada exemplo precisa funcionar
   sozinho: todo id que o JS usa deve estar no HTML do mesmo arquivo. O `index.php` extrai
   esses trechos e os abre em editores na guia "Código"; a demonstração
   fica na guia "Exemplo" (as guias são geradas pelo `index.php`, nada a fazer no exemplo).
   URL: `/?page=<w>&ex=<NN-slug>` (`&view=code` abre na guia Código); `/?page=<w>` mostra o
   índice do componente. Título e descrição são públicos: escreva com acentuação.
   **Editor e botão Rodar:** o visitante altera o JavaScript e o HTML e roda o resultado no iframe
   (`&embed=1&run=1`). O texto alterado fica só na memória da página (`shell.js`) e é colocado no
   exemplo pelo `page.js`; nunca vai para o servidor nem para a URL. Para isso funcionar, os quatro
   marcadores precisam existir, e o que estiver fora deles (`var` global, ajuste do fundo) roda
   mas não aparece no editor. PHP dentro dos trechos é executado antes: o editor mostra o resultado.
   Para arrumar o HTML use as classes `demo-*` de `_shared/page.css` (`demo-card`, `demo-grid`,
   `demo-stack`, `demo-flow`, `demo-label`, `demo-note`, `demo-output`, `demo-button`...); elas
   são só da demo e não existem no SDK.
   **Um exemplo por estilo:** cada valor de `style` de um componente tem página própria,
   `NN-estilo-<estilo>.php`, com título `Estilo <estilo>`. Estilo novo entra junto com a página
   dele. Componente de estilo único fica coberto pelos exemplos comuns. Estilo feito para fundo
   escuro (`minui-dark`, `xmim`) vai num `demo-card demo-dark`.
   **Debug:** não há área de debug na página. `stdlib.logit()`/`stdlib.debug()` escrevem num
   `#debug` oculto do iframe e a moldura mostra as linhas numa janela `wide` aberta pelo botão
   Debug do cabeçalho. Ela abre sozinha nos exemplos que chamam uma dessas funções; use
   `// @debug: 0` se o log não faz parte da demonstração, `// @debug: 1` para forçar.
4. Dados remotos do exemplo vão na própria pasta (`samples/<w>/json-<w>.php`, URL
   `/web/samples/<w>/json-<w>.php`). Para chegar ao `core/` use
   `require(__DIR__."/../../../../../core/webkit/X.php")`. Dados usados por mais de um
   componente ficam em `samples/_shared/`.
5. Nada mais precisa ser registrado: `sdk_load()`, o `make.sh` e o catálogo da demo
   (`samples/_lib.php`) descobrem widgets e exemplos pela simples existência dos arquivos.
   Pastas e arquivos iniciados por `_` não entram no catálogo.

**Interfaces prontas** (`group` = `ready`): as pastas `samples/ui*` (`uicadastro`, `uiconfig`,
`uimonitor`, `uiheatmap`, `uitools`, `uiclientes`) não são componentes, e sim telas completas
adaptadas das pastas `jrpc/` dos outros módulos Admin4, uma por técnica ou estilo. As de
`uiheatmap` são novas, criadas para mostrar o `jheatmap`. Regras delas:

- O comentário `Tela de origem:` no cabeçalho diz de que módulo e arquivo a tela veio.
- Dados sempre fictícios: nomes inventados, `example.com` e as faixas de IP reservadas a
  documentação. Nada de cliente, endereço ou token real, e nenhuma ferramenta executa comando.
- O que só existe em produção (`admin.*`, `jrun()`, requires de `/admin/core`) é trocado por
  equivalentes locais. Janelas abertas sob demanda ficam em `jrpc-<nome>.php`, chamadas com
  `jrpc({url: '/web/samples/<w>/jrpc-<nome>.php'})`; o catálogo ignora esses arquivos.
- O id da janela não pode ser igual ao nome de um campo do `uform` dela: sem `domid`, o campo
  procura primeiro um elemento com o próprio nome e é desenhado por cima da janela.
- O `jstab` de uma janela com rodapé vai dentro de uma `div` posicionada; posicionar a própria
  `div` do `jstab` faz o conteúdo cobrir o rodapé.

Widgets existentes: `fieldset glib jchart jframe jgauge jgrid jheatmap jinterface jitem jline
jmainmenu jpage jprogress jslider jsmenu jstab jstree jtable jtree jwtable ubuttons
udialog uform unotify wide`. Todos têm pasta de exemplos em `samples/`.

Para árvores novas prefira o `jtree` ao `jstree`: aceita o mesmo menu, tem `icon_size`
(16, 18, 20, 24px...) e código procedural. As medidas são calculadas em `jtree_sizes()` e
publicadas como variáveis CSS (`--jtree-*`); linhas e caixa `[+]`/`[-]` são CSS, sem GIF.
O `jstree` permanece por compatibilidade.

`jheatmap` ou `jgrid`? O `jgrid` mostra a situação de cada item (uma imagem ou classe por estado);
o `jheatmap` mostra atividade: brilho, brasa animada, varredura e proporção. No `jheatmap`, `type`
(o que se desenha) e `style` (as cores) são independentes; estilo novo = um CSS com as variáveis
`--jheatmap-*` + a entrada em `jheatmap_global.styles`. O laço de quadros para sozinho quando nada
se move ou o mapa está oculto: quem mudar os dados por fora de `jheatmap_set()` chama
`jheatmap_kick()`.

## Build e distribuição

O build **não roda localmente**: `make.sh` (na raiz do projeto) exige `root`, `/run/`,
`/wwwroot/sdk/htdocs/` e as ferramentas `zstd`/`php` do servidor de compilação.
O envio é feito por `sync.sh` (rsync via SSH), com os destinos definidos no `.env`
(não versionado; modelo em `dev/env.example`).

Os pacotes públicos são compilados pelo GitHub Actions (`.github/workflows/release.yml`), que roda o
mesmo `make.sh` a cada release e anexa os pacotes a ela (`specs/001-publicacao-e-release.md`).

O que `make.sh` faz, em resumo:

1. Copia os fontes de `wwwroot/webkit/web/` (`$SRCDIR`) para `/run/sdk-web/web/` (`$TMPDIR/web`),
   descartando `index.php` e `samples/` — conteúdo só de desenvolvimento. Leva junto `LICENSE` e
   `CREDITS.md`.
2. Concatena `core/js/*.js` → `js/sdk-core.js` e `core/css/*.css` → `css/sdk-core.css`
   (só concatena: o CSS do core **não** passa pelo `css-implode`, as `url(/web/assets/...)`
   ficam como estão). Concatena `legacy/css/*.css` → `css/sdk-icons-legacy.css`, que **não**
   entra no `sdk.css`.
3. Por widget: concatena → `js/widget-<w>.js` e `css/widget-<w>.css`; achata os `ui/`
   num diretório único; passa cada CSS por `core/webkit/css-implode.php`, que **minifica e
   embute as imagens em base64** dentro do próprio CSS.
4. Concatena tudo → `js/sdk.js` e `css/sdk.css` (os arquivos que a produção realmente usa).
5. Confere a lista de arquivos vitais, gera `sdk.tgz`/`sdk.zst`, `sdk-src.*` e
   `admin4-webkit.tgz`/`.zst` (este último já com a árvore `admin/share/webkit/`),
   mais um `.sha256` para cada pacote.

> **`web/` tem dois papéis no `make.sh` — não confunda.** Como *origem* é `wwwroot/webkit/web/`,
> exposto na variável `$SRCDIR`. Como *destino* é `$TMPDIR/web`, a estrutura interna do
> pacote, que define os caminhos que o `install.sh` e o `webinc.dat` esperam — esse **não**
> pode ser renomeado. `css-implode.php` resolve os `url(/web/...)` absolutos a partir de
> `$PRJDIR`, que o `make.sh` passa pela variável de ambiente `SDK_TMPDIR`.

### Instalação em produção

- `share/webkit/install.sh` (e `share/webkit/check.sh`) verifica se `/admin/share/webkit/{js,css,assets,inc}` (inclusive
  `assets/lucide`, `inc/jqueryui/images` e as demais subpastas de `inc/`) e os arquivos vitais (`sdk.js`, `sdk-core.js`, `sdk.css`,
  `sdk-core.css`, `sdk-icons-legacy.css`, `inc/d3js/d3.min.js`, `inc/dygraphs/dygraph.min.js`,
  `inc/dygraphs/dygraph.min.css`, `inc/dygraphs/dygraph-2.1.0-site.js`,
  `inc/dygraphs/dygraph-2.1.0-min.css`, `inc/jquery/jquery.min.js`,
  `inc/jqueryui/jquery-ui.min.js`, `inc/jqueryui/jquery-ui.min.css`,
  `inc/socket.io/socket.io.min.js`) existem; se faltar
  algo, baixa `https://sdk.tmsoft.com.br/admin4-webkit.zst` (servido pelo container
  `docker/webkit-bundle`), confere o `.sha256` publicado
  ao lado e extrai em `/` com `--no-same-owner`. Se o `.sha256` não estiver disponível ele
  apenas avisa e segue — exporte `WEBKIT_REQUIRE_SHA256=1` para tornar a conferência
  obrigatória.
- `docker-build.sh` (build da imagem) e `docker-boot.sh` (entrypoint) apenas chamam o
  `install.sh`. `service.sh` é no-op — este módulo não tem daemon.
- `webinc.dat` publica o SDK para os outros módulos:
  `10001 ; js ; /admin/share/webkit/js/sdk.js` e o CSS equivalente. Prioridade 10000 é o
  copyright (`wwwroot/admin/{js,css}/copyright.*`), que carrega antes. `10002` é o
  `css/sdk-icons-legacy.css`. Prioridades são únicas entre **todos** os módulos
  (`admin4-core/bin/core/webinc-show.php` aborta em colisão).
- `vital-files.dat` = arquivos **de infraestrutura deste repositório** que devem constar no
  pacote; `vital-code.dat` = código a proteger; `vital-escape.dat` = arquivos que **não** vão
  para produção. Os três são conferidos por `_vitalcheck()`
  (`admin4-core/share/core/libaux.sh`) contra a árvore do repositório, então só podem listar
  arquivos que existem aqui — os cinco artefatos do SDK (`sdk.js`, `sdk-core.js`, `sdk.css`,
  `sdk-core.css`, `sdk-icons-legacy.css`) **não** entram: são gerados pelo `make.sh` e quem confere a presença deles
  no container é o `install.sh` (`_find_webkit`).

## Regras de trabalho

- **Não versione nem edite artefatos gerados** (`sdk.js`, `sdk-core.js`, `widget-*.js`,
  `sdk.css`, ...). Eles não existem no repositório; são produzidos pelo `make.sh`.
- Ao alterar o SDK, altere sempre o fonte em `wwwroot/webkit/web/core/` ou
  `wwwroot/webkit/web/widgets/<w>/` — nunca `/admin/share/webkit/`.
- `core/webkit/ujson.php` é **cópia literal** de `admin4-core/core/common/ujson.php` —
  não corrija só um lado: altere no core e copie por cima. Confira com
  `diff core/webkit/ujson.php ../admin4-core/core/common/ujson.php` (saída vazia). Os demais
  arquivos de `core/webkit/` são próprios do módulo, exceto `http.php` e `phpb.php`, que
  duplicam nomes do core com conteúdo divergente (ver `tasks/002-*`).
- Sem dependências externas no SDK. Nada de npm, CDN ou framework. A pasta `wwwroot/webkit/web/inc/`
  (incorporada do antigo módulo `admin4-webinc`) existe **apenas para transportar** bibliotecas
  estáticas (`d3js`, `dygraphs`, `jquery`, `jqueryui`, `socket.io`) consumidas por outros módulos Admin4
  (como `admin4-beeping`); o SDK nunca deve depender nem concatená-las em `sdk.js`/`sdk.css`.
  **Essas bibliotecas fazem parte do projeto e são versionadas no repositório** — produção e build
  nunca baixam terceiros da internet. Para mantê-las sempre atualizadas em desenvolvimento, use
  `./dev/update-inc.sh` (script exclusivo de `dev/`, fora de qualquer pacote), atualize as versões
  no `CREDITS.md`, faça o commit e rode `./release.sh`.
- Compatibilidade retroativa importa: `sdk.js` é carregado por dezenas de módulos Admin4.
  Renomear uma função global pública é uma quebra — prefira adicionar.
- Comentários e mensagens em português (o código-base usa PT-BR sem acentuação em partes
  antigas; siga o estilo do arquivo que estiver editando).
- O repositório é **público**: `github.com/patrickbrandao/admin4-webkit`, branch `main`. `tmp/`,
  `.env`, `.DS_Store` e os assets sem permissão de redistribuição estão no `.gitignore`; o
  `sync.sh` não envia `.git`. Confirme com o usuário antes de operações destrutivas.
- **Toda alteração recebe commit, publicação e release automáticos**: ao concluir e verificar uma
  alteração, faça o commit e rode `./release.sh` na hora, sem pedir confirmação
  (`specs/001-publicacao-e-release.md`). Um commit por alteração lógica, com mensagem em
  português que diga o que mudou e por quê; inclua só os arquivos da própria alteração.
- O SDK é livre sob a licença MIT. Material de terceiros só entra com licença que permita
  redistribuição e com crédito no `CREDITS.md` (`specs/002-licenca-e-creditos.md`).
- O macOS recria `.DS_Store` pelo caminho. São ruído: não os edite nem os inclua em
  listagens. O `make.sh` e o `sync.sh` já os descartam; para limpar a árvore local,
  `find . -name '.DS_Store' -delete`.
