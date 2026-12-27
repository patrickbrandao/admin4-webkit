#!/bin/sh

	# Garantir existencia do webkit no container
	# Alerta: pode resultar em alocacao de espaco no overlay do container
	#         se o Dockerfile nao abodou essa possibilidade

	# Garantir instalacao correta ou aciona instalacao
    sh /admin/share/webkit/install.sh;

exit 0;
