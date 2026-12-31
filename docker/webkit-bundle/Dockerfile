#========================================================================
#
# Container admin4-webkit-bundle = Alpine + nginx + php-fpm + webkit
#
# Pagina web do admin4-webkit: demonstracao com todos os exemplos, SDK
# compilado e minificado, pacote zip e arquivos avulsos para download.
# Traz tambem o admin4-webkit.zst, pacote usado pelos projetos admin4.
#
# - Pacote....: /wwwroot/sdk/htdocs/admin4-webkit.zst (e .sha256)
# - Contexto..: raiz do projeto admin4-webkit (use o ./build.sh)
# - Porta.....: 80 (HTTP)
# - Volumes...: nenhum, o container nao guarda dados
# - runfs em..: /run e /tmp
# - Logs em...: stdout e stderr
#
#========================================================================


#------------------------------------------------------ stage: compiler

    # O resultado nao depende de arquitetura: compila sempre na nativa
    FROM        --platform=$BUILDPLATFORM alpine:3.25 AS compiler
    ARG         SDK_VERSION=""
    # yes = abortar se os assets retidos nao estiverem no disco (clone do GitHub)
    ARG         PRIVATE_ASSETS="yes"
    # assets fora do projeto publico: manter igual ao .gitignore
    ENV         HELD="assets/(sounds|emoji)/.|assets/neticons/(flat-cisco|cisco|x3d)-|assets/smallicons/(flat-cisco-|bank-[0-9])"

    # coreutils, findutils e tar: o make.sh usa opcoes que o busybox nao tem
    RUN         apk add --no-cache \
                    coreutils findutils tar gzip zstd zip \
                    php85 php85-mbstring esbuild && \
                ln -sf /usr/bin/php85 /usr/local/bin/php

    WORKDIR     /allprojects/admin4-webkit
    COPY        . .

    # Compilar com o mesmo make.sh das releases
    RUN         SDK_VERSION="$SDK_VERSION" sh ./make.sh

    # O admin4-webkit.zst ja esta pronto, com todos os assets. A partir daqui e' a
    # parte publica (pagina e sdk.zip): retirar os retidos
    RUN         ( \
                    cd /run/sdk-web/web || exit 26; \
                    find assets -type f | grep -E "$HELD" > /tmp/held.txt; \
                    echo "# Assets retidos, somente no admin4-webkit.zst: $(wc -l < /tmp/held.txt)"; \
                    [ -s /tmp/held.txt ] || [ "$PRIVATE_ASSETS" = "no" ] || { \
                        echo "Fatal, sem os assets retidos (num clone publico use PRIVATE_ASSETS=no)"; \
                        exit 27; \
                    }; \
                    tr '\n' '\0' < /tmp/held.txt | xargs -0 -r rm -f || exit 28; \
                    rm -rf assets/sounds assets/emoji; \
                )

    # Minificar. Sem --format/--bundle o esbuild preserva os nomes globais,
    # que sao a API publica do SDK. O aviso de autoria volta pelo --banner.
    RUN         ( \
                    cd /run/sdk-web/web || exit 31; \
                    NOTE="/*! admin4-webkit $SDK_VERSION | MIT | Patrick Brandao, TMSoft | terceiros: CREDITS.md */"; \
                    for src in js/*.js css/*.css; do \
                        ext="${src##*.}"; \
                        [ "$src" = "css/sdk-icons-legacy.css" ] && continue; \
                        esbuild "$src" --minify --charset=utf8 --log-level=error \
                            --legal-comments=none \
                            --target=chrome80,firefox78,safari13.1 \
                            "--banner:$ext=$NOTE" \
                            --outfile="${src%.*}.min.$ext" || exit 32; \
                    done; \
                )

    # Montar a arvore da imagem final: /admin/core/webkit e /admin/wwwroot/webkit
    RUN         ( \
                    SRC=/allprojects/admin4-webkit; \
                    WWW=/bundle/admin/wwwroot/webkit; \
                    mkdir -p "$WWW/download" /bundle/admin/core/webkit || exit 41; \
                    \
                    echo "# Pacote zip e checksum"; \
                    cd /run/sdk-web || exit 42; \
                    zip -q -9 -r "$WWW/download/sdk.zip" web || exit 43; \
                    cd "$WWW/download" && sha256sum sdk.zip > sdk.zip.sha256 || exit 44; \
                    \
                    echo "# SDK compilado, pagina e exemplos"; \
                    cp -a /run/sdk-web/web "$WWW/web" || exit 45; \
                    cp -a $SRC/wwwroot/webkit/web/samples "$WWW/web/samples" || exit 46; \
                    cp $SRC/wwwroot/webkit/index.php "$WWW/index.php" || exit 47; \
                    for lib in http phpb ujson sdk utils; do \
                        cp $SRC/core/webkit/$lib.php /bundle/admin/core/webkit/ || exit 48; \
                    done; \
                    \
                    echo "# Pacote dos projetos admin4, no caminho que os Dockerfiles deles usam"; \
                    mkdir -p /bundle/wwwroot/sdk/htdocs || exit 50; \
                    cp /wwwroot/sdk/htdocs/admin4-webkit.zst \
                       /wwwroot/sdk/htdocs/admin4-webkit.zst.sha256 \
                       /bundle/wwwroot/sdk/htdocs/ || exit 50; \
                    \
                    echo "# Configuracao dos servicos"; \
                    cp -a $SRC/docker/webkit-bundle/rootfs/. /bundle/ || exit 49; \
                    \
                    echo "# Permissoes"; \
                    chown -R root:root /bundle; \
                    find /bundle -type d -exec chmod 0755 {} +; \
                    find /bundle -type f -exec chmod 0644 {} +; \
                    chmod 0755 /bundle/opt/docker-boot.sh; \
                )

    # Pagina e sdk.zip: abortar se sobrou algo retido por licenca
    # (specs/003-assets-de-terceiros.md) ou arquivo privado do projeto
    RUN         ( \
                    unzip -l /bundle/admin/wwwroot/webkit/download/sdk.zip > /tmp/public.txt || exit 52; \
                    find /bundle >> /tmp/public.txt; \
                    grep -E "$HELD|/\.(env|git|DS_Store)" /tmp/public.txt && { \
                        echo "Fatal, arquivo que nao pode ser distribuido"; \
                        exit 51; \
                    }; \
                    true; \
                )

    # Pacote admin4: checksum, formato e os arquivos que o install.sh exige
    RUN         ( \
                    cd /bundle/wwwroot/sdk/htdocs || exit 61; \
                    sha256sum -c admin4-webkit.zst.sha256 || exit 62; \
                    tar -tf admin4-webkit.zst > /tmp/pkg.txt || exit 63; \
                    for f in js/sdk.js js/sdk-core.js css/sdk.css css/sdk-core.css \
                             css/sdk-icons-legacy.css build.id LICENSE CREDITS.md \
                             assets/gif/ assets/ui/ assets/bigicons/ assets/ui-pc/ \
                             assets/smallicons/ assets/lucide/ \
                             inc/d3js/ inc/dygraphs/ inc/jquery/ inc/jqueryui/ inc/jqueryui/images/ inc/socket.io/ \
                             inc/d3js/d3.min.js \
                             inc/dygraphs/dygraph.min.js \
                             inc/dygraphs/dygraph.min.css \
                             inc/dygraphs/dygraph-2.1.0-site.js \
                             inc/dygraphs/dygraph-2.1.0-min.css \
                             inc/jquery/jquery.min.js \
                             inc/jqueryui/jquery-ui.min.js \
                             inc/jqueryui/jquery-ui.min.css \
                             inc/jqueryui/images/ui-icons_444444_256x240.png \
                             inc/socket.io/socket.io.min.js; do \
                        grep -qxF "./admin/share/webkit/$f" /tmp/pkg.txt || { \
                            echo "Fatal, ausente no admin4-webkit.zst: $f"; exit 64; \
                        }; \
                    done; \
                    grep -vE '^\./(admin/(share/(webkit/.*)?)?)?$' /tmp/pkg.txt && { \
                        echo "Fatal, caminho fora de admin/share/webkit/"; exit 65; \
                    }; \
                    sed 's#^#./admin/share/webkit/#' /tmp/held.txt | sort > /tmp/want.txt; \
                    sort /tmp/pkg.txt | comm -23 /tmp/want.txt - | grep . && { \
                        echo "Fatal, asset retido ausente no admin4-webkit.zst"; exit 66; \
                    }; \
                    true; \
                )


#------------------------------------------------------ imagem final

    FROM        alpine:3.25
    ARG         SDK_VERSION=""

    ENV         TZ=America/Sao_Paulo \
                TRUSTED_PROXIES=""

    # php-mbstring e' usado pelos exemplos (busca sem diferenciar acentuadas)
    RUN         apk add --no-cache nginx php85-fpm php85-mbstring && \
                ln -sf /usr/sbin/php-fpm85 /usr/sbin/php-fpm && \
                rm -rf /etc/nginx/http.d /var/www/localhost

    COPY        --from=compiler /bundle/ /

    # Labels
    LABEL       org.opencontainers.image.title="admin4-webkit-bundle"
    LABEL       org.opencontainers.image.description="admin4-webkit: demonstracao, SDK compilado e downloads"
    LABEL       org.opencontainers.image.authors="Patrick Brandao"
    LABEL       org.opencontainers.image.url="https://github.com/patrickbrandao/admin4-webkit"
    LABEL       org.opencontainers.image.source="https://github.com/patrickbrandao/admin4-webkit"
    LABEL       org.opencontainers.image.version="$SDK_VERSION"
    LABEL       org.opencontainers.image.vendor="TMSoft"
    LABEL       org.opencontainers.image.licenses="MIT"

    EXPOSE      80/tcp
    STOPSIGNAL  SIGTERM

    # /healthz passa pelo nginx e chega ao php-fpm
    HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \
                CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1

    ENTRYPOINT  ["/opt/docker-boot.sh"]
