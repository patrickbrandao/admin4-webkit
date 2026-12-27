#!/bin/sh

# Criar a imagem admin4-webkit-bundle
#
#   ./build.sh                                imagem para amd64 e arm64
#   PLATFORMS=linux/amd64 ./build.sh          uma arquitetura so
#   PRIVATE_ASSETS=no ./build.sh              num clone do GitHub, sem os assets retidos
#   ./build.sh --no-cache                     argumentos extras vao para o docker build

    IMAGE="admin4-webkit-bundle";
    PLATFORMS="${PLATFORMS:-linux/amd64,linux/arm64}";
    _abort(){ echo; echo "Erro: $1"; exit $2; };

    # contexto = raiz do projeto
    cd "$(dirname "$0")/../.." || exit 9;

# Versao = a da release (tag vAAAAMMDD.HHMM); fora de uma release, data e hora UTC
    VERSION="$(git describe --tags --exact-match 2>/dev/null | sed 's/^v//')";
    [ "x$(git status --porcelain 2>/dev/null)" = "x" ] || VERSION="";
    [ "x$VERSION" = "x" ] && VERSION="$(date -u '+%Y%m%d.%H%M')-dev";

    echo "# Criando imagem $IMAGE";
    echo "# alpine => (make.sh + minificacao) => nginx + php-fpm => $IMAGE";
    echo "# Versao.......: $VERSION";
    echo "# Arquiteturas.: $PLATFORMS";

    docker build . \
        "$@" \
        --platform "$PLATFORMS" \
        --build-arg "SDK_VERSION=$VERSION" \
        --build-arg "PRIVATE_ASSETS=${PRIVATE_ASSETS:-yes}" \
        -f docker/webkit-bundle/Dockerfile \
        -t $IMAGE:latest \
        -t $IMAGE:$VERSION || _abort "falha ao criar a imagem $IMAGE" 11;

exit 0;
