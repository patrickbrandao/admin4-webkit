<?php
	// @title: Azulejos cult
	// @description: Estilo cult (claro) e cult-dark: azulejos com ícone em linhas (rows), entrada em cascata e movimento de mola no mouse, inspirado no bloco Integrations do Cult UI.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _click = function(_nid, _bid, _obj){
		stdlib.set_html('ub_cult_log', 'click: ' + _bid + ' (' + _obj.description + ')');
	};

	// menu dos exemplos 1 e 2: so' icone; description vira a dica do mouse
	var _stack = function(){
		return {
			servers:   { icon: 'server',      description: 'Servidores' },
			database:  { icon: 'database',    description: 'Banco de dados' },
			cloud:     { icon: 'cloud',       description: 'Nuvem' },

			linux:     { icon: 'os:linux',    description: 'Linux' },
			container: { icon: 'container',   description: 'Containers' },
			network:   { icon: 'network',     description: 'Rede' },
			terminal:  { icon: 'terminal',    description: 'Terminal' },
			git:       { icon: 'git-branch',  description: 'Repositorios' },

			users:     { icon: 'users',       description: 'Usuários' },
			keys:      { icon: 'key-round',   description: 'Chaves de acesso' },
			firewall:  { icon: 'shield',      description: 'Firewall' },
			mail:      { icon: 'mail',        description: 'E-mail' },
			wifi:      { icon: 'wifi',        description: 'Wi-Fi' },

			monitor:   { icon: 'activity',    description: 'Monitoramento' },
			disks:     { icon: 'hard-drive',  description: 'Discos' },
			settings:  { icon: 'settings',    description: 'Configurações' }
		};
	};

	// 1. losango: 3, 5, 5 e 3 botoes por linha
	ubuttons('ub_cult_light', { style: 'cult', rows: [3,5,5,3], menu: _stack(), onclick: _click });

	// 2. tema escuro
	ubuttons('ub_cult_dark', { style: 'cult-dark', rows: [3,5,5,3], menu: _stack(), onclick: _click });

	// 3. com label, sem rows (quebra automatica), um botao desativado e sem entrada em cascata
	ubuttons('ub_cult_label', {
		style: 'cult',
		animate: false,
		menu: {
			home:   { label: 'Rede',     icon: 'network',  description: 'Rede' },
			users:  { label: 'Usuários', icon: 'users',    description: 'Usuários' },
			mail:   { label: 'E-mail',   icon: 'mail',     description: 'E-mail' },
			alerts: { label: 'Alertas',  icon: 'bell',     description: 'Alertas' },
			lock:   { label: 'Cofre',    icon: 'lock',     description: 'Cofre', status: 'disabled' }
		},
		onclick: _click
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="background:#f5f5f5; padding:48px 16px;"><div id="ub_cult_light"></div></div>
<div style="background:#0a0a0a; padding:48px 16px;"><div id="ub_cult_dark"></div></div>
<div style="background:#f5f5f5; padding:32px 16px;"><div id="ub_cult_label"></div></div>

<div id="ub_cult_log" style="margin:16px; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
