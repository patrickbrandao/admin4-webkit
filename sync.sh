#!/bin/sh

# Fazer upload do projeto para o servidor de compilacao e empacotamento

    # Upload dos arquivos
    _sync(){
        rsync \
            -ravzp \
            --include '/CREDITS.md' \
            --exclude '*.md' \
            --exclude 'specs' \
            --exclude 'release.sh' \
            --exclude 'sync.sh' \
            --exclude 'dev' \
            --exclude 'tmp' \
            --exclude 'tasks' \
            --exclude '.env' \
            --exclude '.DS_Store' \
            --exclude '.git' \
            --exclude '.gitignore' \
            --exclude '.github' \
            -e "ssh -p${SYNC_PORT:-22}" \
            . \
            $1;
    };

# Servidores de destino: ficam no .env (nao versionado), veja dev/env.example
#   SYNC_HOSTS="root@servidor1 root@servidor2"
#   SYNC_PORT="22"
    [ -f ./.env ] && . ./.env;
    [ "x$SYNC_HOSTS" = "x" ] && { echo "Defina SYNC_HOSTS no .env (modelo: dev/env.example)"; exit 11; };

# - Enviar admin4-webkit para pasta nova com outros projetos
    for host in $SYNC_HOSTS; do
        ( _sync $host:/allprojects/admin4-webkit/; );
        ( _sync $host:/admin/; );
    done;

