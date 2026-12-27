#!/bin/sh

# Entrypoint do container admin4-webkit-bundle
# - prepara o /run (que pode ser um tmpfs vazio)
# - inicia php-fpm e nginx; se um deles morrer, encerra o container para
#   que a politica de restart do docker o recrie

# Funcoes
    _log(){ echo "[docker-boot] $*"; };
    _abort(){ echo "[docker-boot] Erro fatal: $1" >&2; exit "$2"; };

# Comando alternativo: docker run ... sh
    [ "$#" -gt 0 ] && exec "$@";

# 1 - diretorios de execucao
    mkdir -p /run/nginx /run/php || _abort "incapaz de escrever em /run" 11;

# 2 - proxies confiaveis (quem pode informar o IP real do cliente)
#     TRUSTED_PROXIES vazia = faixas privadas; preenchida = somente ela
#     (255.255.255.255/32 ja esta dentro de 240.0.0.0/4, e o nginx o recusa escrito a parte)
    DEFAULT_PROXIES="
        0.0.0.0/8 10.0.0.0/8 100.64.0.0/10 127.0.0.0/8 169.254.0.0/16
        172.16.0.0/12 192.0.0.0/24 192.0.2.0/24 192.88.99.0/24 192.168.0.0/16
        198.18.0.0/15 198.51.100.0/24 203.0.113.0/24 224.0.0.0/4 240.0.0.0/4
        2001:db8::/32 4000::/2 8000::/1
    ";
    MODE="env";
    PROXIES="$(echo "$TRUSTED_PROXIES" | tr ',' ' ')";
    [ "x$(echo $PROXIES)" = "x" ] && { MODE="default"; PROXIES="$DEFAULT_PROXIES"; };

    : > /run/nginx/trusted-realip.conf;
    : > /run/nginx/trusted-geo.conf;
    set -f;
    for prefix in $PROXIES; do
        case "$prefix" in
            *[!0-9a-fA-F:./]*) _abort "TRUSTED_PROXIES invalido: $prefix" 12;;
            *.*|*:*) ;;
            *) _abort "TRUSTED_PROXIES invalido: $prefix" 12;;
        esac;
        echo "set_real_ip_from $prefix;" >> /run/nginx/trusted-realip.conf;
        echo "$prefix 1;"                >> /run/nginx/trusted-geo.conf;
    done;
    set +f;
    _log "proxies confiaveis ($MODE):" $PROXIES;

# 3 - conferir configuracoes (um prefixo impossivel, como /33, aparece aqui)
    nginx -t -q -e /dev/stderr -c /etc/webkit/nginx.conf || _abort "configuracao do nginx ou TRUSTED_PROXIES invalida" 13;

# 4 - iniciar servicos
    php-fpm -F -y /etc/webkit/php-fpm.conf -d "date.timezone=${TZ:-UTC}" & FPM=$!;
    nginx -e /dev/stderr -c /etc/webkit/nginx.conf & WEB=$!;
    _log "nginx na porta 80, php-fpm em /run/php/php-fpm.sock";

# 5 - acompanhar ate o docker pedir para parar ou um servico cair
    STOP=0;
    trap 'STOP=1' TERM INT QUIT;
    while [ "$STOP" = "0" ] && kill -0 $FPM 2>/dev/null && kill -0 $WEB 2>/dev/null; do
        sleep 2 & wait $!;
    done;

    kill -QUIT $WEB $FPM 2>/dev/null;
    wait $WEB $FPM;
    [ "$STOP" = "1" ] || _abort "nginx ou php-fpm encerrou sozinho" 20;
    _log "encerrado";

exit 0;
