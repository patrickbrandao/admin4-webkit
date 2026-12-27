{
	"clients": {
		"label": "Clientes",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "hblue",
		"width": 600,
		"height": 400
	},
	"clients_cad": {
		"label": "Cadastro de clientes",
		"parent": "clients",
		"action": "jrpc",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400,
		"url": "/jmainmanu/jrpc.php",
		"module": "a",
		"console": "b"
	},
	"client_find": {
		"label": "Localizar cliente",
		"parent": "clients_cad",
		"action": "jrpc",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"url": "/jmainmenu/jrpc.php",
		"module": "a",
		"console": "b"
	},
	"client_dir": {
		"label": "Lista de clientes",
		"parent": "clients_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "directory",
		"width": 600,
		"height": 400
	},
	"client_news": {
		"label": "Clientes novos",
		"parent": "clients_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "star",
		"width": 600,
		"height": 400
	},
	"client_changerecents": {
		"label": "Alterados recentemente",
		"parent": "clients_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "star",
		"width": 600,
		"height": 400
	},
	"client_map": {
		"label": "Mapa de clientes",
		"parent": "clients_cad",
		"action": "window",
		"target": "ex01-window.php?webport=app&a=1&b=2",
		"type": "option",
		"color": "green",
		"icon": "map",
		"width": 600,
		"height": 400
	},
	"client_add": {
		"label": "Novo cliente",
		"parent": "clients_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "add",
		"width": 600,
		"height": 400,
		"multi": 1
	},
	"users": {
		"label": "Usuários",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "mblue",
		"width": 600,
		"height": 400
	},
	"users_cad": {
		"label": "Cadastro de usuários",
		"parent": "users",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"users_loo": {
		"label": "Localizar usuário",
		"parent": "users_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400
	},
	"users_dir": {
		"label": "Lista de usuários",
		"parent": "users_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "directory",
		"width": 600,
		"height": 400
	},
	"users_chr": {
		"label": "Alterados recentemente",
		"parent": "users_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "edit",
		"width": 600,
		"height": 400
	},
	"users_gmp": {
		"label": "Mapa de usuários",
		"parent": "users_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "map",
		"width": 600,
		"height": 400
	},
	"users_add": {
		"label": "Novo usuário",
		"parent": "users_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "user-plus",
		"console": "add",
		"width": 600,
		"height": 400,
		"module": "users"
	},
	"groups_cad": {
		"label": "Grupos",
		"parent": "users",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"group_dir": {
		"label": "Diretório de grupos",
		"parent": "groups_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "directory",
		"width": 600,
		"height": 400
	},
	"group_list": {
		"label": "Lista de grupos",
		"parent": "groups_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "group",
		"width": 600,
		"height": 400
	},
	"group_add": {
		"label": "Novo grupo",
		"parent": "groups_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "user-plus",
		"width": 600,
		"height": 400
	},
	"group_sublinks": {
		"label": "Atalhos",
		"parent": "groups_cad",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "webshare",
		"width": 600,
		"height": 400
	},
	"support": {
		"label": "Suporte",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "dblue",
		"width": 600,
		"height": 400
	},
	"support_main": {
		"label": "Atendimento",
		"parent": "support",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"support_find": {
		"label": "Localizar chamado",
		"parent": "support_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"blabla": {
		"label": "Vendas",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "pool",
		"width": 600,
		"height": 400
	},
	"blabla_main": {
		"label": "Vendas",
		"parent": "blabla",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"blabla_enterprise": {
		"label": "Dados da empresa",
		"parent": "blabla_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"blabla_options": {
		"label": "Opções",
		"parent": "blabla_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"blabla_reset": {
		"label": "Restaurar padrões",
		"parent": "blabla_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"tools": {
		"label": "Ferramentas",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"tools_main": {
		"label": "Testes de ping",
		"parent": "tools",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"ping_icmp": {
		"label": "Ping ICMP",
		"parent": "tools_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"ping_arp": {
		"label": "Ping ARP",
		"parent": "tools_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"ping_dns": {
		"label": "Ping DNS",
		"parent": "tools_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"system": {
		"label": "Sistema",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "orange",
		"width": 600,
		"height": 400
	},
	"system_main": {
		"label": "Sistema",
		"parent": "system",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"system_enterprise": {
		"label": "Dados da empresa",
		"parent": "system_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"system_options": {
		"label": "Opções",
		"parent": "system_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"system_reset": {
		"label": "Restaurar padrões",
		"parent": "system_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"help": {
		"label": "Ajuda",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "yellow",
		"width": 600,
		"height": 400
	},
	"help_main": {
		"label": "Ajuda",
		"parent": "help",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"help_enterprise": {
		"label": "Dados da empresa",
		"parent": "help_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"help_options": {
		"label": "Opções",
		"parent": "help_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"help_reset": {
		"label": "Restaurar padrões",
		"parent": "help_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"session": {
		"label": "Sessão",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "red",
		"width": 600,
		"height": 400
	},
	"session_main": {
		"label": "Sessão",
		"parent": "session",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"session_enterprise": {
		"label": "Dados da empresa",
		"parent": "session_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"session_options": {
		"label": "Opções",
		"parent": "session_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"session_reset": {
		"label": "Restaurar padrões",
		"parent": "session_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"finance": {
		"label": "Financeiro",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "purple",
		"width": 600,
		"height": 400
	},
	"finance_main": {
		"label": "Financeiro",
		"parent": "finance",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"finance_enterprise": {
		"label": "Dados da empresa",
		"parent": "finance_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"finance_options": {
		"label": "Opções",
		"parent": "finance_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"finance_reset": {
		"label": "Restaurar padrões",
		"parent": "finance_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"integration": {
		"label": "Integração",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "gray",
		"width": 600,
		"height": 400
	},
	"integration_main": {
		"label": "Integração",
		"parent": "integration",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"integration_enterprise": {
		"label": "Dados da empresa",
		"parent": "integration_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"integration_options": {
		"label": "Opções",
		"parent": "integration_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"integration_reset": {
		"label": "Restaurar padrões",
		"parent": "integration_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"extension": {
		"label": "Extensões",
		"parent": false,
		"action": "wide",
		"type": "option",
		"color": "dark",
		"width": 600,
		"height": 400
	},
	"extension_main": {
		"label": "Extensões",
		"parent": "extension",
		"action": "wide",
		"type": "group",
		"color": "green",
		"width": 600,
		"height": 400
	},
	"extension_enterprise": {
		"label": "Dados da empresa",
		"parent": "extension_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"extension_options": {
		"label": "Opções",
		"parent": "extension_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	},
	"extension_reset": {
		"label": "Restaurar padrões",
		"parent": "extension_main",
		"action": "wide",
		"type": "option",
		"color": "green",
		"icon": "binocular",
		"width": 600,
		"height": 400,
		"dev": "eth9"
	}
}
