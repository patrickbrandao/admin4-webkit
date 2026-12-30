#!/bin/sh

# Subir a imagem local em http://localhost:8090 e conferir todas as paginas
#
#   ./test.sh             testa e deixa o container rodando
#   PORT=9000 ./test.sh   outra porta

    NAME="admin4-webkit-bundle-test";
    IMAGE="${IMAGE:-admin4-webkit-bundle:latest}";
    PORT="${PORT:-8090}";
    URL="http://127.0.0.1:$PORT";
    ERRORS=0;
    _fail(){ echo "FALHA: $1"; ERRORS=$(($ERRORS+1)); };
    _code(){ curl -s -o /dev/null -w '%{http_code}' "$URL$1"; };

    cd "$(dirname "$0")" || exit 9;

# Mesmas restricoes do run.sh
    docker rm -f $NAME >/dev/null 2>&1;
    docker run -d --name=$NAME -h $NAME.intranet.br \
        --memory=256m --memory-swap=256m \
        --read-only \
        --tmpfs /run:rw,noexec,nosuid,size=16m \
        --tmpfs /tmp:rw,noexec,nosuid,size=64m \
        -p 127.0.0.1:$PORT:80/tcp \
        $IMAGE || exit 11;

    for i in 1 2 3 4 5 6 7 8 9 10; do [ "$(_code /healthz)" = "200" ] && break; sleep 1; done;
    [ "$(_code /healthz)" = "200" ] || { docker logs $NAME; echo "FALHA: /healthz nao respondeu"; exit 12; };

# Arquivos para download
    for f in /download/sdk.zip /download/sdk.zip.sha256 /web/LICENSE /web/CREDITS.md \
             /web/js/sdk.js /web/js/sdk.min.js /web/js/sdk-core.min.js /web/js/widget-wide.min.js \
             /web/css/sdk.css /web/css/sdk.min.css /web/css/sdk-icons-legacy.css \
             /web/inc/d3js/d3.min.js \
             /web/inc/dygraphs/dygraph.min.js /web/inc/dygraphs/dygraph.min.css \
             /web/inc/dygraphs/dygraph-2.1.0-site.js /web/inc/dygraphs/dygraph-2.1.0-min.css \
             /web/inc/jquery/jquery.min.js \
             /web/inc/jqueryui/jquery-ui.min.js /web/inc/jqueryui/jquery-ui.min.css \
             /web/inc/jqueryui/images/ui-icons_444444_256x240.png \
             /web/inc/socket.io/socket.io.min.js \
             /inc/d3js/d3.min.js /inc/jquery/jquery.min.js /inc/socket.io/socket.io.min.js; do
        [ "$(_code $f)" = "200" ] || _fail "$f";
    done;
    for f in /web/nao-existe.js /inc/nao-existe.js /nao-existe.zst; do
        [ "$(_code $f)" = "404" ] || _fail "$f deveria dar 404";
    done;

# Pacote dos projetos admin4: o baixado por HTTP e' o mesmo que esta na imagem
    PKG="$(curl -s "$URL/admin4-webkit.zst" | shasum -a 256 | cut -d' ' -f1)";
    SUM="$(curl -s "$URL/admin4-webkit.zst.sha256")";
    [ "$SUM" = "$PKG  admin4-webkit.zst" ] || _fail "admin4-webkit.zst nao confere com o .sha256";
    docker exec $NAME sh -c 'cd /wwwroot/sdk/htdocs && sha256sum -c admin4-webkit.zst.sha256' >/dev/null || \
        _fail "admin4-webkit.zst ausente ou corrompido na imagem";
    # completo no pacote (sons, emojis, cisco, x3d, bancos), ausente na pagina
    [ "$(_code /web/assets/smallicons/flat-cisco-router.png)" = "404" ] || _fail "asset retido exposto na pagina";
    curl -s "$URL/admin4-webkit.zst" | docker run --rm -i alpine:3.25 sh -c \
        'apk add -q --no-cache tar zstd >/dev/null 2>&1; cat > /p.zst; tar -tf /p.zst' > /tmp/$NAME.txt;
    for f in sounds/alarm-ok.mp3 emoji/bomb.png smallicons/flat-cisco-router.png \
             neticons/cisco- neticons/flat-cisco- neticons/x3d- smallicons/bank-; do
        grep -qF "./admin/share/webkit/assets/$f" /tmp/$NAME.txt || _fail "ausente no admin4-webkit.zst: $f";
    done;
    rm -f /tmp/$NAME.txt;

# Todas as paginas, 8 por vez: a inicial, os indices, os exemplos, o codigo de cada
# um e os dados remotos que eles usam
    list_pages(){
        cd ../../wwwroot/webkit/web/samples || exit 1;
        echo "/";
        echo "/?embed=1&page=home";
        for d in [a-z]*/; do
            w="${d%/}";
            echo "/?embed=1&page=$w";
            for f in "$w"/[0-9][0-9]-*.php; do
                [ -f "$f" ] || continue;
                echo "/?embed=1&page=$w&ex=$(basename "$f" .php)";
                echo "/?part=code&page=$w&ex=$(basename "$f" .php)";
            done;
        done;
        for f in */json-*.php */jrpc-*.php; do echo "/web/samples/$f"; done;
    };
    RESULT="$( ( list_pages ) | xargs -P 8 -I '{}' curl -s -o /dev/null -w '%{http_code} %{url_effective}\n' "$URL{}")";
    echo "# $(echo "$RESULT" | wc -l | tr -d ' ') paginas conferidas";
    BAD="$(echo "$RESULT" | grep -v '^200 ')";
    [ "x$BAD" = "x" ] || _fail "paginas com erro:
$BAD";

# Avisos e erros do PHP e do nginx saem no log do container
    docker logs $NAME 2>&1 | grep -iE 'PHP (warning|notice|fatal|deprecated|parse)|\[(error|crit|alert|emerg)\]' | sort | uniq -c;
    docker logs $NAME 2>&1 | grep -qE 'PHP (Warning|Fatal|Parse|Deprecated)' && _fail "avisos do PHP no log";

    echo;
    [ "$ERRORS" = "0" ] || { echo "# $ERRORS falha(s)"; exit 1; };
    echo "# Tudo certo. Abra http://localhost:$PORT";
    echo "# Para remover: ./destroy.sh";

exit 0;
