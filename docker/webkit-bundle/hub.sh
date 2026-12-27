#!/bin/sh

# Publicar a imagem no Docker Hub. So publica o que saiu numa release:
#   1. ./release.sh   (na raiz do projeto)
#   2. ./build.sh
#   3. ./test.sh
#   4. ./hub.sh

    IMAGE="admin4-webkit-bundle";
    _abort(){ echo; echo "Erro: $1"; exit $2; };

    cd "$(dirname "$0")" || exit 9;

    [ "x$(git status --porcelain)" = "x" ] || _abort "ha alteracoes sem commit" 11;
    VERSION="$(git describe --tags --exact-match 2>/dev/null | sed 's/^v//')";
    [ "x$VERSION" = "x" ] && _abort "o commit atual nao tem release (rode ./release.sh)" 12;
    docker image inspect $IMAGE:$VERSION >/dev/null 2>&1 || \
        _abort "imagem $IMAGE:$VERSION nao existe (rode ./build.sh)" 13;

# Tag com versao especifica
    docker tag $IMAGE:$VERSION tmsoftbrasil/$IMAGE:$VERSION || exit 14;
# Tag como latest (sempre aponta para a versao mais recente)
    docker tag $IMAGE:$VERSION tmsoftbrasil/$IMAGE:latest   || exit 15;

# Enviar versao especifica
    docker push tmsoftbrasil/$IMAGE:$VERSION || _abort "push recusado" 16;
# Enviar latest
    docker push tmsoftbrasil/$IMAGE:latest   || _abort "push recusado" 17;

# Conferir:
#   https://hub.docker.com/r/tmsoftbrasil/admin4-webkit-bundle

exit 0;
