#!/bin/sh

# Atualizar as bibliotecas externas transportadas em wwwroot/webkit/web/inc/
#
# Script EXCLUSIVO DE DESENVOLVIMENTO (a pasta dev/ nao entra em nenhum pacote
# nem container de producao). As bibliotecas baixadas aqui devem ser versionadas
# no repositorio e publicadas junto com o SDK — producao nunca baixa terceiros.
#
# Uso:
#   ./dev/update-inc.sh           baixa as versoes mais recentes do cdnjs e confere SHA-512
#   ./dev/update-inc.sh --check   apenas mostra as versoes atuais no cdnjs sem alterar nada
#
# Arquivos legados preservados intactos por compatibilidade:
#   - dygraphs/dygraph-2.1.0*     (carregados explicitamente pelo admin4-beeping)
#   - jquery/jquery.mobile-1.3.*  (compatibilidade com telas legadas)

# Funcoes
    _abort(){ echo; echo "Erro fatal: $1" >&2; exit "${2:-20}"; };
    _logit(){ printf '[update-inc] %s\n' "$1"; };

    # Consultar a versao mais recente no cdnjs
    _cdnjs_version(){
        _lib="$1";
        curl -fsSL "https://api.cdnjs.com/libraries/$_lib?fields=version" | \
            php -r '$d = json_decode(stream_get_contents(STDIN), true); echo isset($d["version"]) ? $d["version"] : "";';
    };

    # Baixar o mapa SRI (SHA-512) de uma versao no cdnjs para um arquivo temporario
    _cdnjs_sri_fetch(){
        _lib="$1"; _ver="$2"; _out="$3";
        curl -fsSL "https://api.cdnjs.com/libraries/$_lib/$_ver?fields=sri" -o "$_out" || \
            _abort "Falha ao consultar SRI de $_lib@$_ver" 22;
    };

    # Conferir SHA-512 contra o mapa SRI (para .js/.css), JSON (para .map) ou assinatura PNG
    _verify_file(){
        _srifile="$1"; _rem="$2"; _local="$3";
        [ -s "$_local" ] || _abort "Arquivo baixado vazio: $_rem" 24;

        case "$_local" in
            *.map)
                php -r '$d = json_decode(file_get_contents($argv[1]), true); exit(is_array($d) ? 0 : 1);' "$_local" || \
                    _abort "Source map JSON invalido: $_rem" 25;
                return 0;
                ;;
            *.png)
                php -r '$b = file_get_contents($argv[1], false, null, 0, 8); exit($b === "\x89PNG\r\n\x1a\n" ? 0 : 1);' "$_local" || \
                    _abort "Assinatura PNG invalida: $_rem" 25;
                return 0;
                ;;
        esac;

        _expected="$(php -r '$d = json_decode(file_get_contents($argv[1]), true); echo isset($d["sri"][$argv[2]]) ? $d["sri"][$argv[2]] : "";' "$_srifile" "$_rem")";
        if [ "x$_expected" = "x" ]; then
            _abort "Hash SRI ausente no cdnjs para $_rem" 26;
        fi;
        _actual="sha512-$(openssl dgst -sha512 -binary "$_local" | openssl base64 -A)";
        [ "$_actual" = "$_expected" ] || \
            _abort "Hash SHA-512 divergente para $_rem (esperado $_expected, obtido $_actual)" 27;
    };

    # Baixar um arquivo do cdnjs para o diretorio temporario, validando integridade
    _fetch(){
        _lib="$1"; _ver="$2"; _srifile="$3"; _rem="$4"; _dst="$5";
        _url="https://cdnjs.cloudflare.com/ajax/libs/$_lib/$_ver/$_rem";
        mkdir -p "$(dirname "$_dst")";
        curl -fsSL "$_url" -o "$_dst" || _abort "Erro ao baixar $_url" 23;
        _verify_file "$_srifile" "$_rem" "$_dst";
    };

# Ambiente
    ROOTDIR="$(cd "$(dirname "$0")/.." && pwd)";
    INCDIR="$ROOTDIR/wwwroot/webkit/web/inc";
    [ -d "$INCDIR" ] || _abort "Diretorio inc nao encontrado: $INCDIR" 21;

    CHECK_ONLY="no";
    [ "$1" = "--check" ] && CHECK_ONLY="yes";

    for cmd in curl php openssl; do
        command -v "$cmd" >/dev/null 2>&1 || _abort "Ferramenta ausente: $cmd" 21;
    done;

# Consultar versoes mais recentes no cdnjs
    _logit "Consultando versoes mais recentes no cdnjs...";
    VER_D3="$(_cdnjs_version d3)";
    VER_DYGRAPH="$(_cdnjs_version dygraph)";
    VER_JQUERY="$(_cdnjs_version jquery)";
    VER_JQUERYUI="$(_cdnjs_version jqueryui)";
    VER_SOCKETIO="$(_cdnjs_version socket.io)";

    for v in "$VER_D3" "$VER_DYGRAPH" "$VER_JQUERY" "$VER_JQUERYUI" "$VER_SOCKETIO"; do
        [ "x$v" != "x" ] || _abort "Nao foi possivel consultar todas as versoes no cdnjs" 22;
    done;

    _logit "Versoes mais recentes:";
    _logit "  d3js......: $VER_D3";
    _logit "  dygraphs..: $VER_DYGRAPH (+ legado 2.1.0 preservado)";
    _logit "  jquery....: $VER_JQUERY (+ legado jquery.mobile 1.3.1/1.3.2 preservado)";
    _logit "  jqueryui..: $VER_JQUERYUI";
    _logit "  socket.io.: $VER_SOCKETIO";

    [ "$CHECK_ONLY" = "yes" ] && exit 0;

# Diretorio temporario com limpeza automatica
    TMPDIR="$(mktemp -d /tmp/webkit-inc-XXXXXX)";
    trap 'rm -rf "$TMPDIR"' EXIT INT TERM;

# 1 - d3js
    _logit "Atualizando d3js ($VER_D3)...";
    _cdnjs_sri_fetch d3 "$VER_D3" "$TMPDIR/d3.sri.json";
    for f in d3.js d3.min.js; do
        _fetch d3 "$VER_D3" "$TMPDIR/d3.sri.json" "$f" "$TMPDIR/d3js/$f";
    done;

# 2 - dygraphs
    _logit "Atualizando dygraphs ($VER_DYGRAPH)...";
    _cdnjs_sri_fetch dygraph "$VER_DYGRAPH" "$TMPDIR/dygraph.sri.json";
    for f in dygraph.css dygraph.js dygraph.js.map \
             dygraph.min.css dygraph.min.css.map \
             dygraph.min.js dygraph.min.js.map; do
        _fetch dygraph "$VER_DYGRAPH" "$TMPDIR/dygraph.sri.json" "$f" "$TMPDIR/dygraphs/$f";
    done;
    for f in crosshair hairlines rebase shapes smooth-plotter \
             super-annotations synchronizer unzoom; do
        _fetch dygraph "$VER_DYGRAPH" "$TMPDIR/dygraph.sri.json" "extras/$f.js"     "$TMPDIR/dygraphs/$f.js";
        _fetch dygraph "$VER_DYGRAPH" "$TMPDIR/dygraph.sri.json" "extras/$f.min.js" "$TMPDIR/dygraphs/$f.min.js";
    done;

# 3 - jquery
    _logit "Atualizando jquery ($VER_JQUERY)...";
    _cdnjs_sri_fetch jquery "$VER_JQUERY" "$TMPDIR/jquery.sri.json";
    for f in jquery.js jquery.min.js jquery.min.map \
             jquery.slim.js jquery.slim.min.js jquery.slim.min.map; do
        _fetch jquery "$VER_JQUERY" "$TMPDIR/jquery.sri.json" "$f" "$TMPDIR/jquery/$f";
    done;

# 4 - jqueryui
    _logit "Atualizando jqueryui ($VER_JQUERYUI)...";
    _cdnjs_sri_fetch jqueryui "$VER_JQUERYUI" "$TMPDIR/jqueryui.sri.json";
    _fetch jqueryui "$VER_JQUERYUI" "$TMPDIR/jqueryui.sri.json" "jquery-ui.min.js"             "$TMPDIR/jqueryui/jquery-ui.min.js";
    _fetch jqueryui "$VER_JQUERYUI" "$TMPDIR/jqueryui.sri.json" "themes/base/jquery-ui.min.css" "$TMPDIR/jqueryui/jquery-ui.min.css";
    _fetch jqueryui "$VER_JQUERYUI" "$TMPDIR/jqueryui.sri.json" "themes/base/theme.min.css"     "$TMPDIR/jqueryui/theme.min.css";
    for img in ui-icons_444444_256x240.png ui-icons_555555_256x240.png \
               ui-icons_777620_256x240.png ui-icons_777777_256x240.png \
               ui-icons_cc0000_256x240.png ui-icons_ffffff_256x240.png; do
        _fetch jqueryui "$VER_JQUERYUI" "$TMPDIR/jqueryui.sri.json" "themes/base/images/$img" "$TMPDIR/jqueryui/images/$img";
    done;

# 5 - socket.io
    _logit "Atualizando socket.io ($VER_SOCKETIO)...";
    _cdnjs_sri_fetch socket.io "$VER_SOCKETIO" "$TMPDIR/socketio.sri.json";
    for f in socket.io.js socket.io.js.map \
             socket.io.min.js socket.io.min.js.map \
             socket.io.esm.min.js socket.io.esm.min.js.map \
             socket.io.msgpack.min.js socket.io.msgpack.min.js.map; do
        _fetch socket.io "$VER_SOCKETIO" "$TMPDIR/socketio.sri.json" "$f" "$TMPDIR/socket.io/$f";
    done;

# Aplicar todos os arquivos ja validados em wwwroot/webkit/web/inc/
    _logit "Instalando arquivos validados em $INCDIR...";
    for libdir in d3js dygraphs jquery jqueryui socket.io; do
        mkdir -p "$INCDIR/$libdir";
        cp -R "$TMPDIR/$libdir/." "$INCDIR/$libdir/" || _abort "Falha ao copiar $libdir" 28;
    done;
    find "$INCDIR" -type d -exec chmod 0755 {} +;
    find "$INCDIR" -type f -exec chmod 0644 {} +;

    _logit "Concluido. Atualize as versoes em CREDITS.md se mudaram, faca o commit e rode ./release.sh.";

exit 0;
