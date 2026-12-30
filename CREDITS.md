# Créditos

O **admin4-webkit** é criado e mantido por **Patrick Brandão**
([github.com/patrickbrandao](https://github.com/patrickbrandao)), TMSoft Soluções em
Informática LTDA, e distribuído sob a [licença MIT](LICENSE). Você pode usar, alterar,
distribuir e vender, em projeto livre ou comercial, mantendo o aviso de autoria.

A licença MIT vale para o código do SDK. O material de terceiros listado abaixo continua sob a
licença de cada autor; ao redistribuir o SDK, mantenha este arquivo e a pasta
`assets/licenses/` junto.

## Fontes (`assets/fonts/`)

| Fonte | Autores | Licença |
|---|---|---|
| [Inter](https://github.com/rsms/inter) | The Inter Project Authors | [SIL OFL 1.1](wwwroot/webkit/web/assets/fonts/inter/OFL.txt) |
| [Roboto](https://github.com/googlefonts/roboto-classic) | The Roboto Project Authors | [SIL OFL 1.1](wwwroot/webkit/web/assets/fonts/roboto/OFL.txt) |
| [Droid Sans](https://github.com/google/fonts) | Google Corporation | [Apache 2.0](wwwroot/webkit/web/assets/fonts/droid-sans/LICENSE.txt) |
| [Ubuntu Mono](https://github.com/google/fonts/tree/main/ufl/ubuntumono) | Canonical Ltd. | [Ubuntu Font Licence 1.0](wwwroot/webkit/web/assets/fonts/ubuntu-mono/LICENCE.txt) |
| [Noto Color Emoji](https://github.com/googlefonts/noto-emoji) | Google Inc. | [SIL OFL 1.1](wwwroot/webkit/web/assets/fonts/noto-color-emoji/OFL.txt) |

Roboto, Droid Sans e Noto Color Emoji foram convertidas de TTF para WOFF2, sem mudança no
desenho. As fontes sob a OFL não podem ser vendidas isoladamente.

## Ícones

| Conjunto | Autor | Licença | Onde |
|---|---|---|---|
| [Lucide](https://lucide.dev) | Lucide Contributors; partes do Feather, de Cole Bemis | [ISC e MIT](wwwroot/webkit/web/assets/lucide/LICENSE) | `assets/lucide/` |
| [Fugue Icons](https://p.yusukekamiyamane.com/) | Yusuke Kamiyamane | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | cerca de 2.260 arquivos em `assets/smallicons/` |
| [Silk](http://www.famfamfam.com/lab/icons/silk/) | Mark James | [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) | cerca de 170 arquivos em `assets/smallicons/` |
| `processor-inside.png` | Jakub Steiner | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | `assets/smallicons/` |
| Linux, macOS e Windows | desenhos equivalentes aos do [Simple Icons](https://simpleicons.org) (CC0) | as marcas são dos seus donos | `assets/os/` |

Os arquivos do Fugue e do Silk são idênticos aos originais; alguns mudaram de nome.

## Código

| Projeto | Autor | Licença | Uso no SDK |
|---|---|---|---|
| [metal-fx](https://metal.jakubantalik.com) | Jakub Antalik | [MIT](wwwroot/webkit/web/assets/licenses/metal-fx.txt) | estilo `metal` do `ubuttons`, reescrito sem WebGL |
| [Cult UI](https://www.cult-ui.com) | Nolly Studio (Jordan-Gilliam) | [MIT](wwwroot/webkit/web/assets/licenses/cult-ui.txt) | medidas e cores dos estilos `card` e `cult` do `ubuttons` |
| [Basalt](https://github.com/jesdga95/basalt) | Jesús Gulfo | [MIT](wwwroot/webkit/web/assets/licenses/basalt.txt) | desenho, medidas, cores e animações do `jheatmap`, reescritos no padrão do SDK |
| [JavaScript MD5](https://pajhome.org.uk/crypt/md5/) | Paul Johnston e colaboradores | [BSD](wwwroot/webkit/web/assets/licenses/paj-md5.txt) | `cryptlib.md5` (derivado do "RSA Data Security, Inc. MD5 Message-Digest Algorithm") |
| [Locutus (php.js)](https://locutus.io) | Kevin van Zonneveld e colaboradores | [MIT](wwwroot/webkit/web/assets/licenses/locutus.txt) | funções equivalentes às do PHP na `stdlib` (`number_format`, `htmlentities`) |
| [Prism](https://prismjs.com) | Lea Verou | [MIT](wwwroot/webkit/web/assets/licenses/prism.txt) | realce de código da demonstração; não vai no pacote |

## Bibliotecas transportadas (`inc/`)

O SDK em si não depende destas bibliotecas; elas são apenas transportadas na pasta `inc/`
(antigo módulo `admin4-webinc`) para uso sob demanda por outros módulos do Admin4:

| Biblioteca | Autores | Licença | Onde |
|---|---|---|---|
| [D3.js](https://d3js.org) (v7.9.2) | Mike Bostock | [ISC](wwwroot/webkit/web/assets/licenses/d3.txt) | `inc/d3js/` |
| [Dygraphs](https://dygraphs.com) (v2.2.2 e legado v2.1.0) | Dan Vanderkam e colaboradores | [MIT](wwwroot/webkit/web/assets/licenses/dygraphs.txt) | `inc/dygraphs/` |
| [jQuery](https://jquery.com) (v4.1.0) e jQuery Mobile legado (v1.3.1/1.3.2) | OpenJS Foundation / jQuery Foundation e colaboradores | [MIT](wwwroot/webkit/web/assets/licenses/jquery.txt) | `inc/jquery/` |
| [jQuery UI](https://jqueryui.com) (v1.14.2) | OpenJS Foundation e colaboradores | [MIT](wwwroot/webkit/web/assets/licenses/jquery.txt) | `inc/jqueryui/` |
| [Socket.IO Client](https://socket.io) (v4.8.4) | Guillermo Rauch e colaboradores | [MIT](wwwroot/webkit/web/assets/licenses/socket-io.txt) | `inc/socket.io/` |

## Origem não identificada

Parte dos ícones antigos foi reunida ao longo dos anos sem registro de autoria, e a origem ainda
não foi encontrada:

- cerca de 740 arquivos de `assets/smallicons/`;
- as pastas `bigicons`, `icon48`, `icon128`, `icon256`, `icon512`, `icons`, `micons`,
  `halficons`, `gif`, `ui-pc` e o restante de `neticons`.

A licença MIT do SDK **não cobre** esses arquivos. Se você precisa de garantia de licença, use só
os ícones Lucide (`lu:nome`). Se algum deles é seu, abra uma
[issue](https://github.com/patrickbrandao/admin4-webkit/issues): ele será creditado ou removido.

O visual dos estilos `minui` segue o de uma biblioteca chamada MinUI, cuja página oficial também
não foi localizada.

## Marcas

Logotipos e nomes de sistemas, produtos e empresas pertencem aos seus donos e aparecem apenas
para identificação.
