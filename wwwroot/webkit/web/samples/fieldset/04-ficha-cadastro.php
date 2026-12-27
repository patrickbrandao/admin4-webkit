<?php
	// @title: Ficha de cadastro
	// @description: Cadastro de cliente do admin4-entities: fieldsets flutuantes de largura fixa, ícone e legenda conforme o tipo do cliente, e dois blocos de 50% lado a lado.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	lang.ptbr.fs_ctype0 = 'Dados da empresa';
	lang.ptbr.fs_ctype1 = 'Dados pessoais';
	lang.ptbr.fs_address = 'Endereço';

	// tipo do cliente: 0=empresa, 1=pessoa
	var _icons = {0: 'enterprises', 1: 'user-silhouette'};
	var _show = function(_ctype){
		jlang_list('fs_cli_label', _ctype, {0: 'fs_ctype0', 1: 'fs_ctype1'}, '', '');
		stdlib.getdom('fs_cli_icon').className = 'uform_legend_icon sm-' + _icons[_ctype];
	};
	_show(0);
	jlang_put('fs_cli_addr', 'fs_address', '', '');

	ubuttons('fs_cli_btns', {
		style: 'win7',
		menu: {
			0: {label: 'Empresa', icon: 'enterprises'},
			1: {label: 'Pessoa', icon: 'user-silhouette'}
		},
		onclick: function(_nid, _bid){ _show(stdlib.toint(_bid)); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card">
	<div id="fs_cli_btns" style="margin: 10px;"></div>
	<div style="clear: both; height: 6px;"></div>

	<fieldset style="height: auto; width: 700px; margin: 0px 0px 0px 10px; float: left;">
		<legend>
			<span class="uform_legend_icon" id="fs_cli_icon"></span>
			<span class="uform_legend_text" id="fs_cli_label"></span>
		</legend>
		<table width="100%">
			<tr><td width="18%" height="24" align="right">Nome:&nbsp;</td><td colspan="3"><b>Empresa Exemplo Ltda</b></td></tr>
			<tr><td height="24" align="right">Documento:&nbsp;</td><td width="32%">00.000.000/0001-00</td><td width="18%" align="right">Fundação:&nbsp;</td><td>01/01/2000</td></tr>
		</table>
	</fieldset>

	<fieldset style="height: auto; width: 700px; margin: 8px 0px 0px 10px; float: left;">
		<legend>
			<span class="uform_legend_icon sm-direction"></span>
			<span class="uform_legend_text" id="fs_cli_addr"></span>
		</legend>
		<table width="100%">
			<tr><td width="18%" height="24" align="right">Cidade:&nbsp;</td><td width="32%">Belo Horizonte</td><td width="18%" align="right">CEP:&nbsp;</td><td>30000-000</td></tr>
		</table>
	</fieldset>

	<div style="clear: both; width: 740px;">
		<div style="position: relative; float: left; width: 50%;">
			<fieldset style="margin: 2px 8px; margin-top: 10px;">
				<legend>
					<span class="uform_legend_icon sm-file"></span>
					<span class="uform_legend_text">Resumo</span>
				</legend>
				<div style="height: 80px;">Cliente ativo, sem pendências.</div>
			</fieldset>
		</div>
		<div style="position: relative; float: left; width: 50%;">
			<fieldset style="margin: 2px 8px; margin-top: 10px;">
				<legend>
					<span class="uform_legend_icon sm-telephone"></span>
					<span class="uform_legend_text">Contatos</span>
				</legend>
				<div style="height: 80px;">(31) 0000-0000</div>
			</fieldset>
		</div>
		<div style="clear: both;"></div>
	</div>
</div>

<!-- //@html-end -->
