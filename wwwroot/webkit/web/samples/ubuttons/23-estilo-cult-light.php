<?php
	// @title: Estilo cult-light
	// @description: Azulejos no tema claro: só ícone em linhas definidas por rows, com texto e quebra automática, e desativado. O nome cult é o mesmo estilo.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _click = function(_nid, _bid, _obj){
		stdlib.set_html('ub_log', 'clique: ' + _bid + ' (' + _obj.description + ')');
	};

	// 1. so' icone, em linhas de 2, 3 e 2 azulejos
	ubuttons('ub_rows', {
		style: 'cult-light',
		rows: [2,3,2],
		menu: {
			servidores: { icon: 'server', description: 'Servidores' },
			nuvem: { icon: 'cloud', description: 'Nuvem' },
			rede: { icon: 'network', description: 'Rede' },
			terminal: { icon: 'terminal', description: 'Terminal' },
			banco: { icon: 'database', description: 'Banco de dados' },
			firewall: { icon: 'shield', description: 'Firewall' },
			discos: { icon: 'hard-drive', description: 'Discos' }
		},
		onclick: _click
	});

	// 2. com texto, sem a entrada em cascata
	ubuttons('ub_label', {
		style: 'cult-light',
		animate: false,
		menu: {
			usuarios: { label: 'Usuários', icon: 'users', description: 'Usuários' },
			email: { label: 'E-mail', icon: 'mail', description: 'E-mail' },
			alertas: { label: 'Alertas', icon: 'bell', description: 'Alertas' },
			cofre: { label: 'Cofre', icon: 'lock', description: 'Cofre', status: 'disabled' }
		},
		onclick: _click
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display: flex; flex-direction: column; gap: 40px; padding: 48px 16px; background: #f5f5f5;">
	<div id="ub_rows"></div>
	<div id="ub_label"></div>
</div>
<div class="demo-output" id="ub_log" style="margin: 16px 20px;">Clique em um azulejo.</div>

<!-- //@html-end -->
