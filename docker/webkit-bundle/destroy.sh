#!/bin/sh

# Parar e remover os containers
    docker rm -f admin4-webkit-bundle      2>/dev/null;
    docker rm -f admin4-webkit-bundle-test 2>/dev/null;

# Destruir as imagens locais (todas as versoes)
    for image in admin4-webkit-bundle tmsoftbrasil/admin4-webkit-bundle; do
        docker images -q "$image" | sort -u | while read id; do docker rmi -f "$id"; done;
    done;

exit 0;
