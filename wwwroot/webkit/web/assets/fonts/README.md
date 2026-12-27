# Fontes do SDK

Fontes livres citadas pelos estilos do SDK. Cada pasta traz a licença original, que deve
acompanhar os arquivos em qualquer redistribuição. As regras `@font-face` ficam em
`web/core/css/05-fonts.css`; o navegador só baixa a fonte quando algum texto a usa.

| Pasta | Fonte | Licença | Origem | Alteração |
|---|---|---|---|---|
| `inter/` | Inter 4.1 (variável) | SIL OFL 1.1 | github.com/rsms/inter | nenhuma |
| `roboto/` | Roboto (variável) | SIL OFL 1.1 | github.com/google/fonts, `ofl/roboto` | convertida de TTF para WOFF2 |
| `droid-sans/` | Droid Sans | Apache 2.0 | github.com/google/fonts, `apache/droidsans` (revisão a39a2f1) | convertida de TTF para WOFF2 |
| `ubuntu-mono/` | Ubuntu Mono | Ubuntu Font Licence 1.0 | github.com/google/fonts, `ufl/ubuntumono` | nenhuma |
| `noto-color-emoji/` | Noto Color Emoji (COLRv1) | SIL OFL 1.1 | github.com/googlefonts/noto-emoji | convertida de TTF para WOFF2 |

As demais fontes citadas no CSS (Arial, Verdana, Tahoma, Helvetica, Segoe UI, Menlo, Consolas,
SF Mono, Lucida Grande...) são proprietárias: o SDK apenas usa a que já estiver instalada no
computador. Os arquivos delas **não podem** ser colocados aqui.
