#!/bin/sh

# Rodar o container em producao, atras do Traefik

# Variaveis
    NAME="admin4-webkit-bundle";
    LOCAL="$NAME.intranet.br";
    DOMAIN="$(hostname -f)";
    FQDN="${FQDN:-webkit.$DOMAIN}";

# Imagem publicada (para a construida localmente: IMAGE=admin4-webkit-bundle ./run.sh)
    IMAGE="${IMAGE:-tmsoftbrasil/admin4-webkit-bundle:latest}";

# Remover atual:
    docker rm -f $NAME 2>/dev/null;

# Criar e rodar:
# - sem volumes: o container nao guarda dados
# - sem -p: o acesso e' pelo Traefik. Informe o IP dele em TRUSTED_PROXIES para
#   que so ele possa declarar o IP do cliente (vazio = qualquer faixa privada)
    docker run \
        -d --restart=unless-stopped \
        \
        --name=$NAME -h $LOCAL \
        --memory=256m \
        --memory-swap=256m \
        \
        --read-only \
        --tmpfs /run:rw,noexec,nosuid,size=16m \
        --tmpfs /tmp:rw,noexec,nosuid,size=64m \
        \
        --network network_public \
        \
        -e TZ=America/Sao_Paulo \
        -e TRUSTED_PROXIES="$TRUSTED_PROXIES" \
        \
        --label "traefik.enable=true" \
        --label "traefik.http.routers.$NAME.rule=Host(\`$FQDN\`)" \
        --label "traefik.http.routers.$NAME.entrypoints=web,websecure" \
        --label "traefik.http.routers.$NAME.tls=true" \
        --label "traefik.http.routers.$NAME.tls.certresolver=letsencrypt" \
        --label "traefik.http.services.$NAME.loadbalancer.server.port=80" \
        --label "traefik.http.services.$NAME.loadbalancer.passHostHeader=true" \
        \
        $IMAGE || exit 11;

    echo;
    echo " WebKit";
    echo "    Shell......: docker exec -it $NAME sh";
    echo "    web........: https://$FQDN";
    echo;

exit 0;
