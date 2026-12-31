#!/bin/sh

# Compilar pacote final do SDK para distribuicao
# - Os arquivos do pacote devem ficar disponiveis
#   para as aplicacoes em /web/ do servidor HTTP

# Funcoes
    _abort(){ echo; echo "Erro fatal: $1"; exit $2; };
    cdfolder(){
        echo "# Acessando $1";
        cd "$1" || _abort "Incapaz de acessar o diretorio '$1', erro $?." 19;
    };
    # implodir arquivos
    # A saida costuma ficar na mesma pasta e com a mesma extensao das partes. Ela e'
    # gravada como .part e renomeada no fim: se nascesse com o nome final, o ls podia
    # lista-la como mais uma parte, e o implode_files apagava o proprio resultado.
    join_files(){
        jfdir="$1";
        jfext="$2"
        jfout="$3";
        cdfolder "$jfdir";
        echo "# - join_files: $jfdir ($jfext) -> $jfout";
        ls -1 *.$jfext | sort | while read f; do cat "$f"; done > "$jfout.part";
        mv -f "$jfout.part" "$jfout" || _abort "Falha ao gravar $jfout" 25;
    };
    # unificar arquivos (deleta as partes)
    implode_files(){
        jfdir="$1";
        jfext="$2"
        jfout="$3";
        cdfolder "$jfdir";
        echo "# - join_files: $jfdir ($jfext) -> $jfout";
        ls -1 *.$jfext | sort | while read f; do cat "$f"; rm -f "$f"; done > "$jfout.part";
        mv -f "$jfout.part" "$jfout" || _abort "Falha ao gravar $jfout" 25;
    };

# 1 - pasta principal dos fontes
#     ATENCAO: 'web' tem dois papeis distintos neste script.
#       - ORIGEM  : os fontes do SDK, hoje em $PRJDIR/wwwroot/webkit/web  ($SRCDIR)
#       - DESTINO : a estrutura interna do pacote, $TMPDIR/web        (nao mexer:
#                   define os caminhos que install.sh e webinc.dat esperam)
    PRJDIR="$1";
    SRCDIR="";
    FOUND=0;
    [ "x$PRJDIR" = "x" ] && PRJDIR=$(pwd);

    # layout atual: <projeto>/wwwroot/webkit/web/
    if [ -d "$PRJDIR/wwwroot/webkit/web" -a -d "$PRJDIR/wwwroot/webkit/web/assets" ]; then
        SRCDIR="$PRJDIR/wwwroot/webkit/web";
        echo "# Diretorio do projeto: $PRJDIR";
        FOUND=1;
    fi;
    # invocado de dentro de core/webkit/ ou de outro subdiretorio
    if [ "$FOUND" = "0" ]; then
        if [ -d "$PRJDIR/../wwwroot/webkit/web" -a -d "$PRJDIR/../wwwroot/webkit/web/assets" ]; then
            PRJDIR=$(readlink -f "$PRJDIR/..");
            SRCDIR="$PRJDIR/wwwroot/webkit/web";
            echo "# Diretorio do projeto: $PRJDIR";
            FOUND=2;
        fi;
    fi;
    # caminho fixo do servidor de compilacao
    if [ "$FOUND" = "0" ]; then
        if [ -d "/allprojects/admin4-webkit/wwwroot/webkit/web/assets" ]; then
            PRJDIR="/allprojects/admin4-webkit";
            SRCDIR="$PRJDIR/wwwroot/webkit/web";
            echo "# Diretorio do projeto: $PRJDIR";
            FOUND=3;
        fi;
    fi;
    if [ "$FOUND" = "0" ]; then
        echo "# Diretorio do projeto nao informado";
        echo "# requer diretorio wwwroot/webkit/web/assets dentro do caminho especificado";
        _abort "Sem diretorio dos fontes." 11;
    fi;
    echo "# Diretorio dos fontes: $SRCDIR";

    # script de optimizacao de CSS
    CSS_IMPLODE="$PRJDIR/core/webkit/css-implode.php";
    [ -f "$CSS_IMPLODE" ] || _abort "Script de compilacao CSS nao encontrado: $CSS_IMPLODE" 15;

    # diretorio de publicacao dos pacotes no servidor de compilacao
    OUTDIR="/wwwroot/sdk/htdocs";
    #[ -d "$OUTDIR" ] || _abort "Diretorio de publicacao ausente: $OUTDIR" 16;
    mkdir -p "$OUTDIR";

# 2 - criar diretorio temporario para empacotamento e compilacao
    TMPDIR="/run/sdk-web";
    rm -rf "$TMPDIR" 2>/dev/null; sync;
    mkdir -p "$TMPDIR"; sync;
    echo "# Diretorio temporario: $TMPDIR";

    # arquivos vitais que precisam constar no resultado
    VITALS="";

# 3 - copiar
#     origem  = $SRCDIR (wwwroot/webkit)
#     destino = $TMPDIR/web (estrutura interna do pacote)
    cdfolder "$PRJDIR";
    mkdir -p "$TMPDIR/web";
    cp -rav "$SRCDIR/." "$TMPDIR/web/" || _abort "Erro $? ao copiar diretorio '$SRCDIR'." 21;
    sync;

    # conteudo que so existe no ambiente de desenvolvimento
    rm -rf "$TMPDIR/web/samples"   2>/dev/null;
    rm -f  "$TMPDIR/web/index.php" 2>/dev/null;

    # licenca e creditos acompanham o pacote (exigencia das licencas de terceiros)
    for licfile in LICENSE CREDITS.md; do
        cp "$PRJDIR/$licfile" "$TMPDIR/web/$licfile" || _abort "Arquivo de licenca ausente: $licfile" 24;
        VITALS="$VITALS /web/$licfile";
    done

    # bibliotecas externas transportadas para outros modulos (antigo admin4-webinc)
    # ficam intactas em /web/inc/, sem entrar no sdk.js nem no sdk.css
    VITALS="$VITALS /web/inc/d3js/d3.min.js";
    VITALS="$VITALS /web/inc/dygraphs/dygraph.min.js";
    VITALS="$VITALS /web/inc/dygraphs/dygraph.min.css";
    VITALS="$VITALS /web/inc/dygraphs/dygraph-2.1.0-site.js";
    VITALS="$VITALS /web/inc/dygraphs/dygraph-2.1.0-min.css";
    VITALS="$VITALS /web/inc/jquery/jquery.min.js";
    VITALS="$VITALS /web/inc/jqueryui/jquery-ui.min.js";
    VITALS="$VITALS /web/inc/jqueryui/jquery-ui.min.css";
    VITALS="$VITALS /web/inc/jqueryui/images/ui-icons_444444_256x240.png";
    VITALS="$VITALS /web/inc/socket.io/socket.io.min.js";

    # remover arquivos desnecessarios e metadados
    find "$TMPDIR" -name .DS_Store -delete 2>/dev/null;

    # diretorios finais
    mkdir -p "$TMPDIR/web/ui";
    mkdir -p "$TMPDIR/web/js";
    mkdir -p "$TMPDIR/web/css";
    sync;

    # diretorios intermediarios (temporarios)
    mkdir -p "$TMPDIR/parts/js";
    mkdir -p "$TMPDIR/parts/css";
    mkdir -p "$TMPDIR/parts/ui";
    sync;

# 4 - unificar arquivos CSS e JS dos diretorios
    # javascript principal
    implode_files "$TMPDIR/web/core/js"  "js"   "$TMPDIR/parts/js/01-sdk.js";
    cp "$TMPDIR/parts/js/01-sdk.js"    "$TMPDIR/web/js/sdk-core.js";
    sync;
    VITALS="$VITALS /web/js/sdk-core.js";

    # css principal
    implode_files "$TMPDIR/web/core/css" "css"  "$TMPDIR/parts/css/01-sdk.css";
    cp "$TMPDIR/parts/css/01-sdk.css"  "$TMPDIR/web/css/sdk-core.css";
    sync;
    VITALS="$VITALS /web/css/sdk-core.css";

    # css legado de icones (classes sm-<nome>/bi-<nome>), FORA do sdk.css.
    # Publicado a parte (webinc.dat, prioridade 10002) para o HTML que ainda
    # usa class="sm-x". So concatena: as url(/web/assets/...) ficam como estao
    # (nao passa pelo css-implode, que embutiria milhares de PNG em base64).
    # O codigo novo usa stdlib.icon_class() (core/js/84-icons.js).
    [ -d "$TMPDIR/web/legacy/css" ] || _abort "Diretorio do CSS legado de icones ausente: web/legacy/css" 23;
    implode_files "$TMPDIR/web/legacy/css" "css" "$TMPDIR/web/css/sdk-icons-legacy.css";
    sync;
    VITALS="$VITALS /web/css/sdk-icons-legacy.css";


# 5 - unificar arquivos js e css dos widgets
    cdfolder "$TMPDIR/web/widgets";
    id=10;
    for widget in *; do
        WGDIR="$TMPDIR/web/widgets/$widget";

        # ignorar arquivos
        [ -f "$WGDIR" ] && continue;

        # id unico do widget na juncao
        id=$(($id+1));

        echo;
        echo "# - [$id] Processando widget: $widget";

        # copiar pasta UI
        [ -d "$WGDIR/ui" ] && {
            cp -ra $WGDIR/ui/* "$TMPDIR/parts/ui/";
            sync;
        };

        # copiar javascript e unificar
        [ -d "$WGDIR/js"  ] && {
            jspth="$WGDIR/js/$widget.js";
            jsdst="$TMPDIR/parts/js/$id-$widget.js";
            jsmod="$TMPDIR/web/js/widget-$widget.js";

            # implodir partes do widget
            echo "#         Unificando JS";
            implode_files "$WGDIR/js"  "js"   "$jspth";

            # copiar original unificado para implosao com JS unificado final
            cp -ra "$WGDIR/js/$widget.js" "$jsdst";
            sync;

            # copia para uso isolado do widget
            cp -ra "$WGDIR/js/$widget.js" "$jsmod";
            sync;
            VITALS="$VITALS /web/js/widget-$widget.js";
        };

        # copiar css e unificar
        [ -d "$WGDIR/css" ] && {
            csspth="$WGDIR/css/$widget.css";
            cssdst="$TMPDIR/parts/css/$id-$widget.css";
            cssmod="$TMPDIR/web/css/widget-$widget.css";

            # implodir partes do widget
            echo "#         Unificando CSS";
            implode_files "$WGDIR/css" "css"  "$csspth";

            # gerar css otimizado e com imagens build-in
            # SDK_TMPDIR: raiz para resolver os url(/web/...) absolutos
            SDK_TMPDIR="$TMPDIR" php "$CSS_IMPLODE" "$csspth" "$cssdst" || \
                _abort "Falha ao executar: $CSS_IMPLODE $csspth $cssdst" 19;

            # copia para uso isolado do widget
            cp -ra "$cssdst" "$cssmod";
            sync;
            VITALS="$VITALS /web/css/widget-$widget.css";
        };
    done


# 6 - implodir arquivos CSS e JS finais
    cdfolder "$TMPDIR/parts/css";

    # javascript
    implode_files "$TMPDIR/parts/js"   "js"   "$TMPDIR/web/js/sdk.js";
    VITALS="$VITALS /web/js/sdk.js";
    sync;

    # css principal
    implode_files "$TMPDIR/parts/css"  "css"  "$TMPDIR/web/css/sdk.css";
    VITALS="$VITALS /web/css/sdk.css";
    sync;

# 6b - versao do SDK
#      [BUG-43] stdlib.getversion() devolvia o marcador literal
#      'V_003_SDK_VERSION' em qualquer ambiente, porque nenhuma etapa do build
#      substituia o texto - nao havia como saber a versao do SDK instalada num
#      container. Agora o marcador e' trocado aqui, DEPOIS da concatenacao e
#      ANTES da geracao dos pacotes.
#      Atencao: so os artefatos gerados em $TMPDIR sao alterados. O pacote
#      sdk-src.* e' feito a partir de $PRJDIR (os fontes), onde o marcador
#      precisa continuar literal - e continua, pois nada abaixo toca em $PRJDIR.
#      A release do GitHub informa a versao pela variavel SDK_VERSION, para que
#      seja a mesma da tag; sem ela vale a data e hora do build.
    SDK_VERSION="${SDK_VERSION:-$(date -u '+%Y%m%d.%H%M')}";
    echo "# Versao do SDK: $SDK_VERSION";
    for verfile in "$TMPDIR/web/js/sdk-core.js" "$TMPDIR/web/js/sdk.js"; do
        [ -f "$verfile" ] || continue;
        sed -i "s/V_003_SDK_VERSION/${SDK_VERSION}/g" "$verfile" || \
            _abort "Falha ao gravar a versao em $verfile" 22;
    done
    # gravar identificador da compilacao para invalidacao de cache em producao
    printf '%s\n' "$SDK_VERSION" > "$TMPDIR/web/build.id" || \
        _abort "Falha ao gravar $TMPDIR/web/build.id" 22;
    VITALS="$VITALS /web/build.id";
    sync;

# 7 - apagar arquivos temporarios
    rm -rf "$TMPDIR/parts"       2>/dev/null;
    rm -rf "$TMPDIR/web/ui"      2>/dev/null;
    rm -rf "$TMPDIR/web/core"    2>/dev/null;
    rm -rf "$TMPDIR/web/widgets" 2>/dev/null;
    rm -rf "$TMPDIR/web/legacy"  2>/dev/null;
    sync;

# 8 - ajustes de permissoes finais
    echo "# Ajustando permissoes...";
    chown -R root:root "$TMPDIR";
    cd "$TMPDIR" && find "$TMPDIR" -type d -exec chmod 0755 {} \;
    cd "$TMPDIR" && find "$TMPDIR" -type f -exec chmod 0644 {} \;
    sync;


# 9 - conferir arquivos vitais no resultado
    cdfolder "$TMPDIR";
    echo -n "# Conferindo arquivos vitais ";
    for vitalfile in $VITALS; do
        [ -f ".$vitalfile" ] || _abort "# Arquivo ausente: $vitalfile";
        echo -n ".";
    done
    echo " OK";


# 10 - pagina final pronta pra uso web
    echo "# Preparando pacotes de distribuicao";
    echo;
    echo "# Limpando pacotes anteriores...";
    rm -f $OUTDIR/sdk.tgz 2>/dev/null;
    rm -f $OUTDIR/sdk.zst 2>/dev/null;
    rm -f $OUTDIR/sdk-src.tgz 2>/dev/null;
    rm -f $OUTDIR/sdk-src.zst 2>/dev/null;
    sync; sleep 1;

    echo "# Publicando SDK...";
    cp -ra $TMPDIR/* $OUTDIR/;
    sync;

    # pacote para download
    cd "$TMPDIR" && {
        echo "# -- Comprimindo sdk.tgz";
        ( tar cf - . | gzip -9c        > $OUTDIR/sdk.tgz; ); sync; sleep 1;

        echo "# -- Comprimindo sdk.zst";
        ( tar cf - . | zstd -T0 -19 - -o $OUTDIR/sdk.zst; ); sync; sleep 1;
    };

    # fontes para download
    cd "$PRJDIR" && {
        echo "# -- Comprimindo sdk-src.tgz";
        ( tar cf - . | gzip -9c        > $OUTDIR/sdk-src.tgz; ); sync; sleep 1;

        echo "# -- Comprimindo sdk-src.zst";
        ( tar cf - . | zstd -T0 -19 - -o $OUTDIR/sdk-src.zst; ); sync; sleep 1;
    };


# 11 - pacote admin4-webkit para uso em sistemas admin4
    echo "# Preparando pacote admin4-webkit";
    echo;

    echo "# Limpando pacotes anteriores...";
    rm -f $OUTDIR/admin4-webkit.tgz 2>/dev/null;
    rm -f $OUTDIR/admin4-webkit.zst 2>/dev/null;
    rm -f $OUTDIR/admin4-webkit.tgz.sha256 2>/dev/null;
    rm -f $OUTDIR/admin4-webkit.zst.sha256 2>/dev/null;
    sync; sleep 1;

    # Pasta do projeto webkit
    ADM4WEBKIT="/tmp/admin4-webkit";
    rm -rf "$ADM4WEBKIT" 2>/dev/null;
    mkdir -p "$ADM4WEBKIT/admin/share/webkit";

    echo "# Publicando SDK...";
    cp -ra $TMPDIR/web/* "$ADM4WEBKIT/admin/share/webkit/";
    sync;

    # pacote para download
    cd "$ADM4WEBKIT" && {
        echo "# -- Comprimindo admin4-webkit.tgz";
        ( tar cf - . | gzip -9c        > $OUTDIR/admin4-webkit.tgz; ); sync; sleep 1;

        echo "# -- Comprimindo admin4-webkit.zst";
        ( tar cf - . | zstd -T0 -19 - -o $OUTDIR/admin4-webkit.zst; ); sync; sleep 1;
    };


# 11b - checksums dos pacotes publicados
#       o install.sh baixa <pacote>.sha256 e confere antes de extrair em /
    echo "# Gerando checksums...";
    (
        cd "$OUTDIR" || exit 1;
        for pkg in sdk.tgz sdk.zst sdk-src.tgz sdk-src.zst \
                   admin4-webkit.tgz admin4-webkit.zst; do
            [ -f "$pkg" ] || continue;
            sha256sum "$pkg" > "$pkg.sha256";
            echo "#   $(cat "$pkg.sha256")";
        done;
        sync;
    );


# 12 - Concluido, apresentar
    echo;
    echo "# Arquivos em $OUTDIR"
    (
        cd $OUTDIR/;
        ls -lah *.tgz *.zst *.sha256;
    );
    echo;


# 13 - Copiar pacotes para /allprojects/packages/
    # admin4-webkit.zst >

echo;
echo "# Pacote do SDK concluido.";
echo;



exit 0










