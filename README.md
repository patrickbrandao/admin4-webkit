# admin4-webkit

SDK livre de interface para navegador, em **JavaScript e CSS puros**: janelas, tabelas, árvores,
gráficos, medidores, menus e formulários prontos para sistemas administrativos. É a camada de
interface do sistema Admin4.

- **Sem dependências.** Não há framework, npm, CDN nem empacotador.
- **Dois arquivos em produção**, `sdk.js` e `sdk.css`. No desenvolvimento não há compilação:
  edite e recarregue a página.
- **Dados por JSON.** Um motor compartilhado cuida das requisições, das repetições e da limpeza
  dos componentes.
- **Ícones por nome**, como `lu:save` (Lucide), criados sob demanda.
- **Fontes livres incluídas**, baixadas pelo navegador só quando a página usa.

```js
wide('ola', {
	title: 'Olá, mundo',
	style: 'xwhite',
	icon: 'lu:sparkles',
	width: 320, height: 90,
	html: 'Janela criada com uma chamada.'
});
```

## Ver a demonstração

A demonstração traz os componentes com exemplos funcionando e o código de cada um, que você pode
alterar e rodar ali mesmo, além de telas completas em "Interfaces prontas". Só é preciso ter o PHP:

```bash
git clone https://github.com/patrickbrandao/admin4-webkit.git
cd admin4-webkit
php -S localhost:8000 -t wwwroot/webkit
```

Abra <http://localhost:8000>. Com Docker, a mesma página vem pronta, com o SDK compilado e minificado
e os arquivos para baixar, em <http://localhost:8090>:

```bash
docker run -d --name admin4-webkit-bundle -p 8090:80 tmsoftbrasil/admin4-webkit-bundle
```

O ambiente completo de desenvolvimento, com nginx e PHP-FPM, está em
[DEV-ENV.md](DEV-ENV.md).

## Componentes

| Grupo | Componentes |
|---|---|
| Janelas e diálogos | `wide` (janelas), `udialog` (alertas e confirmações), `unotify` (notificações) |
| Menus e navegação | `jmainmenu`, `jsmenu`, `jstab` (guias), `jtree` e `jstree` (árvores), `jframe` (área dividida), `ubuttons` |
| Dados e gráficos | `jtable`, `jpage` (paginação), `jwtable` (grade semanal), `jchart`, `glib` (gráficos SVG), `jgauge`, `jgrid`, `jheatmap` (mapa de calor em colmeia), `jprogress` |
| Formulários | `uform` e seus campos, `jslider`, `fieldset` |
| Base | `stdlib` (utilitários), `cm_*` (barramento e XHR), `jinterface` (templates), `jitem`, `jline` (linhas), ícones |

Cada componente é uma função global `componente(id, configuracao)`.

## Usar no seu projeto

Baixe o [sdk.tgz](https://github.com/patrickbrandao/admin4-webkit/releases/latest/download/sdk.tgz)
da última release, extraia na raiz do site, para que os arquivos respondam em `/web/`, e carregue:

```html
<link rel="stylesheet" href="/web/css/sdk.css">
<script src="/web/js/sdk.js"></script>
```

O prefixo `/web/` é fixo: o CSS e o resolvedor de ícones buscam as imagens nele.

| Pacote da release | Conteúdo |
|---|---|
| `sdk.tgz`, `sdk.zst` | o SDK em `web/`, para qualquer site |
| `admin4-webkit.tgz`, `admin4-webkit.zst` | os mesmos arquivos em `admin/share/webkit/`, para o Admin4 |

Cada pacote tem um `.sha256` ao lado. Para compilar você mesmo, rode o `./make.sh` em **Linux, como
`root`, com `php` e `zstd`**. Ele grava em `/run/sdk-web/`, `/tmp/admin4-webkit/` e
`/wwwroot/sdk/htdocs/`, então prefira um servidor de compilação ou contêiner.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `wwwroot/webkit/web/core/` | biblioteca base |
| `wwwroot/webkit/web/widgets/` | um diretório por componente |
| `wwwroot/webkit/web/assets/` | ícones, imagens, fontes e licenças de terceiros |
| `wwwroot/webkit/web/inc/` | bibliotecas externas apenas transportadas para outros módulos Admin4 (`d3js`, `dygraphs`, `jquery`, `jqueryui`, `socket.io`) |
| `wwwroot/webkit/web/samples/` | exemplos da demonstração |
| `core/webkit/`, `share/webkit/` | ferramentas de build e instalação no Admin4 |
| `docker/webkit-bundle/` | [container](docker/webkit-bundle/README.md) com a demonstração e os downloads |
| `specs/` | especificações, a partir de [specs/INDEX.md](specs/INDEX.md) |

As convenções de código estão em [AGENTS.md](AGENTS.md). Toda alteração é publicada na `main` e vira
uma [release](https://github.com/patrickbrandao/admin4-webkit/releases).

## Licença e créditos

Criado por [Patrick Brandão](https://github.com/patrickbrandao), TMSoft Soluções em Informática
LTDA, sob a [licença MIT](LICENSE): use, altere, distribua e venda, em projeto livre ou comercial,
mantendo o aviso de autoria.

Ícones, fontes e trechos de código de terceiros mantêm a licença de cada autor. A lista completa,
com os ícones antigos de origem ainda não identificada, está em [CREDITS.md](CREDITS.md).
