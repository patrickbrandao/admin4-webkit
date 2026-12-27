<?php
	// @title: Diálogo de informações
	// @description: Um udialog do tipo info com marca e texto no topo e tabela de dados, cada linha com seu ícone. É a forma mais curta de fazer uma tela informativa: uma chamada, sem janela nem formulário.
	// @stage: 460
	// Tela de origem: admin4-license, jrpc/info.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _rows = [
		['Cliente', 'enterprises', '1001 - Empresa Exemplo'],
		['Chave da licença', 'license-key', 'DEMO-0000-1111-2222'],
		['Assinatura', 'certificate-message', '5e8f 09a1 77c2 d410'],
		['Ativação', 'certificate-key', '9b3c 42de 1187 ab90'],
		['Validade', 'certificate-next-green', '31/12/2027'],
		['Distribuição', 'box-close-blue', 'Admin4 26.12'],
		['Núcleo', 'tux', 'Linux 6.12']
	];

	var _open = function(){
		var _html = '<table width="100%" style="font-size:12px;">';
		for(var _i=0; _i<_rows.length; _i++){
			_html += '<tr><td width="170" height="25"><span style="margin-left:6px" class="sm-label-with-icon '+stdlib.icon_class(_rows[_i][1], 'sm')+'">'+_rows[_i][0]+'</span></td>';
			_html += '<td>'+_rows[_i][2]+'</td></tr>';
		}
		_html += '</table>';

		udialog('license_info', {
			type: 'info', icon: 'license',
			title: 'Informações da licença',
			width: 560, height: 330,
			text: '<b style="font-size:16px;">Admin4</b><br>Sistema de gerência de redes<br>Licença de demonstração',
			content: _html
		});
	};

	ubuttons('license_btn', {
		style: 'win7',
		menu: { open: { label: 'Ver licença', icon: 'license-key', onclick: _open } }
	});
	_open();

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="license_btn"></div>

<!-- //@html-end -->
