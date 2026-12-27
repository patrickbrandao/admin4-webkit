#!/bin/sh

# Script a preparar imagem docker para rodar modulos admin4
# Instalador do webkit / sdk

# Funcoes
	_abort(){ _logitr "Erro fatal: $1"; exit $2; }
	_logit(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[96m$2\033[0m" || /bin/echo -e "\x1B[96m$1\033[0m"; }
	_logity(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[93m$2\033[0m" || /bin/echo -e "\x1B[93m$1\033[0m"; }
	_logitg(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[92m$2\033[0m" || /bin/echo -e "\x1B[92m$1\033[0m"; }
	_logitr(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[91m$2\033[0m" || /bin/echo -e "\x1B[91m$1\033[0m"; }
	_logitp(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[95m$2\033[0m" || /bin/echo -e "\x1B[95m$1\033[0m"; }
	_logita(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\033[0;90m$2\033[0m" || /bin/echo -e "\033[0;90m$1\033[0m"; }
	_logit2(){ /bin/echo -ne "\033[0;90m[$(date '+%y%m%d %T')]\033[0m "; [ "$1" = "-n" ] && /bin/echo -ne "\x1B[96m$2 \x1B[92m$3\033[0m" || /bin/echo -e "\x1B[96m$1 \x1B[92m$2\033[0m"; }

	# Garantir instalacao correta ou aciona instalacao
    sh /admin/share/webkit/install.sh;

exit 0;
