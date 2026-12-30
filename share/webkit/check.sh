#!/bin/sh

# Verificar presenca do SDK Webkit e assets instalados

    export PATH='/usr/sbin:/sbin:/usr/bin:/bin:/usr/local/bin:/usr/local/sbin';

# Funcoes de log
#--------------------------------------------------------------------------------

    _logitr(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[91m$2\033[0m" || /bin/echo -e "\x1B[91m$1\033[0m"; };
    _logitw(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[97m$2\033[0m" || /bin/echo -e "\x1B[97m$1\033[0m"; };
    _logitw_n(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[97m$2\033[0m" || /bin/echo -ne "\x1B[97m$1\033[0m"; };

    _echo_lighcyan_n(){ /bin/echo -ne "\x1B[96m$@\033[0m"; };
    _echo_ok(){ /bin/echo -en "\\033[71G"; /bin/echo -en "\x1B[97m["; /bin/echo -en "\033[1;32m  OK  \033[0m"; /bin/echo -e "\x1B[97m]\033[0m"; };

    _abort_fatal(){ echo; _logitr "[admin4-webkit] Erro fatal: $1"; exit "${2:-20}"; };

# Funcoes de verificacao
#--------------------------------------------------------------------------------

    # Verificar diretorios do SDK Webkit
    DIRNOTFOUND="";
    _webkit_dirs_check(){
        DIRNOTFOUND="";
        _dirs="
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
        for _d in $_dirs; do
            [ -d "$_d" ] && continue;
            DIRNOTFOUND="$_d $DIRNOTFOUND";
        done;
        DIRNOTFOUND=$(/bin/echo $DIRNOTFOUND);
        [ "x$DIRNOTFOUND" = "x" ] && return 0;
        return 1;
    };

    # Verificar arquivos principais do SDK Webkit
    FILENOTFOUND="";
    _webkit_files_check(){
        FILENOTFOUND="";
        _files="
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
        for _f in $_files; do
            [ -f "$_f" ] && continue;
            FILENOTFOUND="$_f $FILENOTFOUND";
        done;
        FILENOTFOUND=$(/bin/echo $FILENOTFOUND);
        [ "x$FILENOTFOUND" = "x" ] && return 0;
        return 1;
    };

# Iniciar verificacoes
#--------------------------------------------------------------------------------

    _logitw "[admin4-webkit] Verificacao do SDK Webkit";

# - Diretorios do SDK
    _logitw_n "[admin4-webkit] SDK dirs ";
    _webkit_dirs_check \
        || _abort_fatal "Diretorios do SDK Webkit ausentes: [$DIRNOTFOUND]." 21;
    _echo_lighcyan_n "[found]";
    _echo_ok;

# - Arquivos principais do SDK
    _logitw_n "[admin4-webkit] SDK files ";
    _webkit_files_check \
        || _abort_fatal "Arquivos do SDK Webkit ausentes: [$FILENOTFOUND]." 22;
    _echo_lighcyan_n "[found]";
    _echo_ok;

exit 0;
