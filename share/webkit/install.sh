#!/bin/sh

# Garantir instalacao do webkit SDK

    # Funcoes
    _logit(){ /bin/echo -en "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[96m$2\033[0m" || /bin/echo -e "\x1B[96m$1\033[0m"; };
    _logit_n(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[96m$2\033[0m" || /bin/echo -ne "\x1B[96m$1\033[0m"; };
    _echo_success(){ /bin/echo -en "\\033[71G"; /bin/echo -en "\x1B[97m["; /bin/echo -en "\033[1;32m  OK  \033[0m"; /bin/echo -e "\x1B[97m]\033[0m"; };
    _echo_failure(){ /bin/echo -en "\\033[71G"; /bin/echo -en "\x1B[97m["; /bin/echo -en "\033[1;31m FAIL \033[0m"; /bin/echo -e "\x1B[97m]\033[0m"; };
    _echo_cyan_n(){ /bin/echo -ne "\033[1;36m$1\033[0m"; };
    _echo_yellow(){ /bin/echo -e "\033[1;33m$1\033[0m"; };

    _abort(){ echo; echo; _echo_cyan_n "[WEBKIT]"; _echo_yellow " $1"; echo; echo; exit "${2:-20}"; };

    # Testar se o SDK esta presente
    webkit_errno=0;
    webkit_error="";
    _find_webkit(){
        en=0;
        dlist="
            /admin/share/webkit/js
            /admin/share/webkit/css
            /admin/share/webkit/assets
            /admin/share/webkit/assets/gif
            /admin/share/webkit/assets/ui
            /admin/share/webkit/assets/bigicons
            /admin/share/webkit/assets/ui-pc
            /admin/share/webkit/assets/smallicons
            /admin/share/webkit/assets/lucide
            /admin/share/webkit/inc
            /admin/share/webkit/inc/d3js
            /admin/share/webkit/inc/dygraphs
            /admin/share/webkit/inc/jquery
            /admin/share/webkit/inc/jqueryui
            /admin/share/webkit/inc/jqueryui/images
            /admin/share/webkit/inc/socket.io
        ";
        flist="
            /admin/share/webkit/js/sdk.js
            /admin/share/webkit/js/sdk-core.js
            /admin/share/webkit/css/sdk.css
            /admin/share/webkit/css/sdk-core.css
            /admin/share/webkit/css/sdk-icons-legacy.css
            /admin/share/webkit/inc/d3js/d3.min.js
            /admin/share/webkit/inc/dygraphs/dygraph.min.js
            /admin/share/webkit/inc/dygraphs/dygraph.min.css
            /admin/share/webkit/inc/dygraphs/dygraph-2.1.0-site.js
            /admin/share/webkit/inc/dygraphs/dygraph-2.1.0-min.css
            /admin/share/webkit/inc/jquery/jquery.min.js
            /admin/share/webkit/inc/jqueryui/jquery-ui.min.js
            /admin/share/webkit/inc/jqueryui/jquery-ui.min.css
            /admin/share/webkit/inc/socket.io/socket.io.min.js
        ";
        # Diretorios
        for d in $dlist; do
            en=$(($en+1));
            [ -d "$d" ] && continue;
            webkit_error="not found directory: $d";
            webkit_errno=$en;
            return $en;
        done;
        # Arquivos
        for f in $flist; do
            en=$(($en+1));
            [ -f "$f" ] && continue;
            webkit_error="not found file: $f";
            webkit_errno=$en;
            return $en;
        done;
        # concluiu sem erros
        webkit_errno=0;
        webkit_error="";
    };

    # Conferir integridade do pacote baixado
    # - o servidor de compilacao publica <pacote>.sha256 ao lado do pacote
    # - WEBKIT_REQUIRE_SHA256=1 torna a conferencia obrigatoria (recomendado);
    #   sem isso, a ausencia do .sha256 apenas emite aviso, para nao quebrar
    #   instalacoes enquanto o arquivo nao estiver publicado em todos os canais
    _webkit_checksum(){
        _pkg="$1"; _url="$2";
        _sum="$_pkg.sha256";
        rm -f "$_sum" 2>/dev/null;
        if ! wget -q "$_url.sha256" -O "$_sum"; then
            rm -f "$_sum" 2>/dev/null;
            [ "$WEBKIT_REQUIRE_SHA256" = "1" ] && \
                _abort "Checksum $_url.sha256 indisponivel e WEBKIT_REQUIRE_SHA256=1" 23;
            _logit "[WEBKIT] AVISO: $_url.sha256 indisponivel, instalando sem conferencia";
            return 0;
        fi;
        # o arquivo .sha256 referencia o pacote pelo nome-base
        ( cd "$(dirname "$_pkg")" && sha256sum -c "$(basename "$_sum")" >/dev/null 2>&1 ) || \
            _abort "Checksum invalido para $_pkg (esperado por $_url.sha256)" 24;
        _logit "[WEBKIT] Checksum conferido";
        rm -f "$_sum" 2>/dev/null;
    };

    # Instalar SDK webkit apartir de link BETA
    _webkit_install(){
        SDK_URL="https://sdk.tmsoft.com.br/admin4-webkit.zst";
        SDK_PKG="/run/admin4-webkit.zst";
        # - Baixar
        wget "$SDK_URL" -O "$SDK_PKG" || _abort "Erro $? ao baixar SDK $SDK_PKG da url $SDK_URL" 21;
        # - Conferir integridade antes de extrair na raiz como root
        _webkit_checksum "$SDK_PKG" "$SDK_URL";
        # - Instalar
        #   --no-same-owner: nao aplicar uid/gid gravados no pacote
        tar --no-same-owner -xvf "$SDK_PKG" -C / || _abort "Erro $? ao descompactar $SDK_PKG em /" 22;
        # - Remover pacote temporario
        rm -rf "$SDK_PKG" 2>/dev/null;
    };


#-------------------------------------------------------------------------------

    # Em docker o pacote ja esta instalado previamente
    # if [ "$ADMIN4MODE" = "docker" ]; then
    #     if [ "$1" = "force" ]; then
    #         # modo forcado, instalar localmente
    #         true;
    #     else
    #         # abordando, modo docker, deveria ser instalado
    #         # pelo dockerfile do projeto admin4-webkit
    #         exit 0;
    #     fi;
    # fi;

    # Testar se esta instalado corretamenta
    _find_webkit && exit 0;
    _logit "[WEBKIT] Ausente ($webkit_errno), requer instalacao";

    # Instalar
    _webkit_install;

    # Testar novamente
    _find_webkit;
    if [ "$webkit_errno" = "0" ]; then
        # tudo OK
        _logit_n "[WEBKIT] Instalacao concluida"; _echo_success;
        exit 0;
    else
        # nao instalou
        _logit_n "[WEBKIT] Erro $webkit_errno ($webkit_error)"; _echo_failure;
        exit 25;
    fi;


exit 0;

