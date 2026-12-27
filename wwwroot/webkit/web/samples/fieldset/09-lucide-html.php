<?php
	// @title: Lucide: HTML escrito à mão
	// @description: Fieldset em HTML puro com Lucide: a classe do ícone vem de stdlib.icon_class(); com máscara o ícone assume a cor da legenda.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// nao existe classe pronta por icone Lucide (como sm-x): stdlib.icon_class()
	// cria a regra sob demanda e devolve as classes a aplicar.
	// 3o parametro true = mascara (icone na cor do texto)
	var _list = document.querySelectorAll('#fs_luhtml [data-icon]');
	for(var _i=0; _i<_list.length; _i++){
		var _mask = _list[_i].parentNode.style.color ? true : false;
		_list[_i].className = 'uform_legend_icon ' + stdlib.icon_class(_list[_i].getAttribute('data-icon'), 'lu', _mask);
	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card">
	<div id="fs_luhtml">
	<fieldset style="margin: 10px;">
		<legend>
			<span class="uform_legend_icon" data-icon="user-round"></span>
			<span class="uform_legend_text">Cliente</span>
		</legend>
		Empresa Exemplo Ltda
	</fieldset>
	<fieldset style="margin: 10px;">
		<legend>
			<span class="uform_legend_icon" data-icon="map-pin"></span>
			<span class="uform_legend_text">Endereço</span>
		</legend>
		Belo Horizonte - MG
	</fieldset>
	<fieldset style="margin: 10px;">
		<legend style="color: #2563eb;">
			<span class="uform_legend_icon" data-icon="activity"></span>
			<span class="uform_legend_text">Monitoramento (azul)</span>
		</legend>
		Todos os sensores respondendo
	</fieldset>
	<fieldset style="margin: 10px;">
		<legend style="color: #dc2626;">
			<span class="uform_legend_icon" data-icon="triangle-alert"></span>
			<span class="uform_legend_text">Atenção (vermelho)</span>
		</legend>
		Disco acima de 90%
	</fieldset>
	</div>
</div>

<!-- //@html-end -->
